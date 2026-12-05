import { useRef, useState } from "react";
import type { ComponentPropsWithRef, ComponentType } from "react";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import type { WebViewProps } from "react-native-webview";
import type {
  WebViewErrorEvent,
  WebViewMessageEvent,
  WebViewNavigation,
} from "react-native-webview/lib/WebViewTypes";
import { handleMessage } from "../bridge";
import type { BridgeMessage, BridgeResponse } from "../bridge/types";
import { WEB_URL } from "../config/env";

/**
 * Typings do react-native-webview@14 declaram `class WebView<P = undefined>
 * extends Component<WebViewProps & P>` — com o default, `WebViewProps & undefined`
 * vira `never` no TS strict. Re-tipamos como component com props reais.
 */
type TypedWebView = ComponentType<
  WebViewProps & ComponentPropsWithRef<typeof WebView>
>;

const ShellWebView = WebView as unknown as TypedWebView;

/** Injetado na página web: API mínima do bridge do lado do browser. */
const BRIDGE_INIT_JS = `
(function () {
  if (window.limaoBridge) return;
  var handlers = {};
  window.limaoBridge = {
    send: function (msg) {
      try {
        window.ReactNativeWebView.postMessage(JSON.stringify(msg));
        return true;
      } catch (e) {
        return false;
      }
    },
    on: function (type, fn) {
      handlers[type] = fn;
    },
    receive: function (response) {
      try {
        var data = typeof response === "string" ? JSON.parse(response) : response;
        if (data && data.type && handlers[data.type]) {
          handlers[data.type](data);
        }
        if (window.__limaoBridgeOnMessage) {
          window.__limaoBridgeOnMessage(data);
        }
      } catch (e) {}
    }
  };
})();
true;
`;

export function AppWebView() {
  const webRef = useRef<WebView | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const respond = (response: BridgeResponse) => {
    const json = JSON.stringify(response).replace(/</g, "\\u003c");
    webRef.current?.injectJavaScript(
      `window.limaoBridge && window.limaoBridge.receive(${json}); true;`,
    );
  };

  const onMessage = (event: WebViewMessageEvent) => {
    try {
      const raw = event.nativeEvent.data;
      const msg = JSON.parse(raw) as BridgeMessage;
      if (!msg || typeof msg.type !== "string") return;
      handleMessage(msg, respond);
    } catch {
      // Mensagem fora do contrato do bridge é ignorada.
    }
  };

  const onNavigationStateChange = (_nav: WebViewNavigation) => {
    // Evolução: bloquear navegação para fora do domínio do mvp/.
  };

  const onError = (event: WebViewErrorEvent) => {
    setLoadError(event.nativeEvent.description || "Falha ao carregar o app");
    setLoading(false);
  };

  const retry = () => {
    setLoadError(null);
    setLoading(true);
    webRef.current?.reload();
  };

  if (loadError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Sem conexão com o servidor</Text>
        <Text style={styles.errorBody}>{loadError}</Text>
        <Text style={styles.errorHint}>
          Verifique se o app web (mvp/) está rodando e se EXPO_PUBLIC_WEB_URL
          está correto no mobile/.env{"\n"}Atual: {WEB_URL}
        </Text>
        <Button title="Tentar novamente" onPress={retry} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ShellWebView
        ref={webRef}
        source={{ uri: WEB_URL }}
        originWhitelist={["http://*", "https://*"]}
        injectedJavaScript={BRIDGE_INIT_JS}
        onMessage={onMessage}
        onNavigationStateChange={onNavigationStateChange}
        onError={onError}
        onLoadEnd={() => setLoading(false)}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled
        startInLoadingState={false}
        style={styles.webview}
      />
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#16a34a" />
          <Text style={styles.loadingText}>Carregando Limão.Coom…</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  webview: { flex: 1, backgroundColor: "#ffffff" },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  loadingText: { marginTop: 12, color: "#525252", fontSize: 14 },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#ffffff",
    gap: 10,
  },
  errorTitle: { fontSize: 18, fontWeight: "700", color: "#171717" },
  errorBody: { fontSize: 13, color: "#737373", textAlign: "center" },
  errorHint: {
    fontSize: 12,
    color: "#a3a3a3",
    textAlign: "center",
    marginBottom: 8,
  },
});

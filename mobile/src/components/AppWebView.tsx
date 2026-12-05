import { useRef } from "react";
import type { ComponentPropsWithRef, ComponentType } from "react";
import {
  WebView,
  type WebViewMessageEvent,
  type WebViewNavigation,
  type WebViewProps,
} from "react-native-webview";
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

  return (
    <ShellWebView
      ref={webRef}
      source={{ uri: WEB_URL }}
      originWhitelist={["http://*", "https://*"]}
      injectedJavaScript={BRIDGE_INIT_JS}
      onMessage={onMessage}
      onNavigationStateChange={onNavigationStateChange}
      javaScriptEnabled
      domStorageEnabled
      cacheEnabled
      startInLoadingState
      style={{ flex: 1, backgroundColor: "#ffffff" }}
    />
  );
}

# mobile — App híbrido (Expo + WebView)

Shell mobile nativo do **Limão.Coom** que carrega a UI web do `mvp/` dentro de uma WebView, com bridge tipado para capacidades nativas. Decisão registrada em **ADR005** (`spec/3_adrs.md`).

## Arquitetura

```
Instalador
   │
   ├─ Web/PWA (mvp/)  ──────────────┐
   │                                ├─► BFF (mvp/ API) ─► MongoDB
   └─ App híbrido (mobile/) ────────┘
        Expo shell + react-native-webview
        bridge: WhatsApp, auth, device, push (futuro)
```

- **Uma UI, dois clientes:** a WebView carrega a mesma UI Next.js/Tailwind do `mvp/`.
- **Bridge** (`src/bridge/`): só JSON simples (`OPEN_WHATSAPP`, `GET_DEVICE`, `AUTH_TOKEN`). Sem lógica de negócio na ponte.
- **Web/PWA e BFF continuam** exatamente como estão — nada aqui substitui o `mvp/`.

## Setup

```bash
cd mobile
npm install

# URL do deployment do mvp/ (web + BFF)
echo 'EXPO_PUBLIC_WEB_URL=http://localhost:3000' > .env

npx expo start
```

> `react-native-webview` tem código nativo: use development build
> (`npx expo run:ios` / `npx expo run:android`) ou EAS — não roda no Expo Go puro.

## Bridge (contrato)

Web → nativo (injetado na página):

```ts
window.limaoBridge.send({ type: "OPEN_WHATSAPP", payload: { phone: "5511...", message: "..." } });
window.limaoBridge.on("GET_DEVICE", (res) => console.log(res.data));
```

Nativo → web: `injectJavaScript` chamando `window.limaoBridge.receive(response)`.

| Ação | Payload | Resposta |
|---|---|---|
| `OPEN_WHATSAPP` | `{ phone, message? }` | `{ ok }` |
| `GET_DEVICE` | `{ requestId? }` | `{ platform, version, appVersion }` |
| `AUTH_TOKEN` | `{ token }` | `{ ok, data: { token } }` |

## Comandos

```bash
npx expo start          # dev server
npx tsc --noEmit        # typecheck
npx expo lint           # lint
npx expo-doctor         # saúde do projeto
```

## Referências

- `spec/3_adrs.md` → ADR005
- `spec/2_arquitetura.md` → §3 Clientes (Dual-Client)
- `spec/1_requisitos.md` → RNF01

# mobile — App Nativo (Expo / React Native)

Aplicativo mobile nativo do **Limão.Coom** em **React Native + Expo**, consumindo diretamente a API (BFF) do `mvp/`. Decisão registrada em **ADR 006** (`spec/3_adrs.md`), que substituiu a abordagem híbrida com WebView (ADR 005).

## Arquitetura

```
Instalador
   │
   ├─ Web / PWA (mvp/)  ──────────────┐
   │                                  ├─► BFF (mvp/src/app/api/*) ─► MongoDB / Tray
   └─ App nativo (mobile/) ───────────┘
        Expo + React Native (TypeScript)
        UI nativa + SecureStore/AsyncStorage + Linking (WhatsApp)
```

- **UI 100% nativa:** telas e fluxos migrados do `mvp/` para React Native em `mobile/`.
- **Mesmo BFF:** o `mvp/` continua servindo a aplicação web/PWA e todas as rotas de API em `mvp/src/app/api/*`.

## Setup

```bash
cd mobile
npm install

# URL base da API do mvp/ (BFF)
echo 'EXPO_PUBLIC_API_URL=http://localhost:3001' > .env

npx expo start
```

## Comandos

```bash
npx expo start          # dev server
npx tsc --noEmit        # typecheck
npx expo lint           # lint
npx expo-doctor         # saúde do projeto
```

## Referências

- `spec/3_adrs.md` → ADR 006
- `spec/2_arquitetura.md` → §3 Clientes (Dual-Client)
- `spec/1_requisitos.md` → RNF01

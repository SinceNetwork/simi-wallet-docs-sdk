# Connections & Security Architecture

Simi Wallet supports four connection transports while ensuring private keys and recovery phrases never enter a third-party dApp page.

← Back to [README](../README.md) · Related: [SDK Integration](./SDK_INTEGRATION.md) · [WalletConnect v2](./WALLETCONNECT.md)

---

## 1. Transport Comparison

| Transport | Best For | How Messages Travel | Guide |
| --- | --- | --- | --- |
| **In-App DApp Browser (Native)** | Android / iOS mobile users | Provider injected at document start; bridged via native WebView messaging. | [SDK Guide](./SDK_INTEGRATION.md) |
| **Browser Extension** | Desktop Chromium browsers | Isolated content script → background service worker → dedicated approval popup. | [SDK Guide](./SDK_INTEGRATION.md) |
| **Popup SDK (`sdk.js`)** | Any website without extension | Opens `https://simiwallets.sincenetwork.com/connect?transport=popup`; communicates via verified `postMessage` or encrypted mobile relay. | [SDK Guide](./SDK_INTEGRATION.md) |
| **WalletConnect v2** | Cross-device QR / deep-link pairing | Standard WalletConnect v2 relay with requested-only namespace approval across EVM and 23 non-EVM chains. | [WalletConnect Guide](./WALLETCONNECT.md) |

---

## 2. Mobile / PWA Encrypted Relay (`sdk.js`)

When a mobile browser or installed PWA opens the approval window without a live `window.opener` reference back to the requesting tab:

1. `sdk.js` generates a one-time 32-byte random key stored **only in the URL fragment (`#req=...&k=...`)**, which browsers do not send in HTTP requests.
2. The Simi Wallet approval page reads and immediately strips the fragment from the address bar/history.
3. After the user approves or rejects, the wallet encrypts the response using **AES-GCM** with that one-time key.
4. The requesting website fetches, decrypts, validates the matching request `id`, and immediately deletes the temporary relay entry. Plaintext or forged responses are rejected.

---

## 3. Approval & User Protection Model

- **Origin Verification:** Approval popups only trust official Simi Wallet origins (`https://simiwallets.sincenetwork.com` and localhost during local development).
- **Mandatory Authentication:** Every connection, signature, and transaction requires user confirmation via PIN or Fingerprint / Face ID.
- **Session Isolation:** Connected sites can be reviewed and revoked at any time from **Settings → Connected Apps**.
- **Approval Guard:** Users can warn on or block unlimited ERC-20 allowances and NFT `setApprovalForAll` requests, and optionally enable local Security FAQ prompts (stored strictly on-device).

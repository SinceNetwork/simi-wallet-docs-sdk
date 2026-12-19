# Simi Wallet — Developer SDK, WalletConnect & Integration Docs

Public integration documentation, connection specifications, and copy-paste examples for **Simi Wallet** — a self-custodial multi-chain wallet supporting Bitcoin, Ethereum, Solana, TRON, TON, and **139+ blockchains**.

> **Note:** This repository contains public developer documentation, SDK usage guides, WalletConnect integration details, and examples only. The core Simi Wallet app, backend services, and administrative infrastructure remain private for security.

## Official Links

- **Web App / SDK Host:** https://simiwallets.sincenetwork.com
- **SDK Script (v2.0.2):** `https://simiwallets.sincenetwork.com/sdk.js`
- **Interactive Playground:** https://simiwallets.sincenetwork.com/sdk-playground.html
- **Web DApp / Pairing Page:** https://simiwallets.sincenetwork.com/dapps
- **Android Listing:** https://play.google.com/store/apps/details?id=com.sincenetwork.simiwallet
- **Security Policy:** [SECURITY.md](./SECURITY.md)

## Quick Start (One Line of Code)

Add a **Connect Simi Wallet** button to any website — works across desktop, mobile, PWA, in-app browser, and extension:

```html
<script
  src="https://simiwallets.sincenetwork.com/sdk.js"
  data-key="simi_pk_YOUR_SITE_KEY"
  data-chains="all"
  data-chain="1"
  data-button
></script>
```

Generate a public site label key (`simi_pk_...`) inside **Simi Wallet → Settings → Developer & Integrate SDK**.

> Keys only label your site. Every connection, signature, and transaction requires explicit user approval inside Simi Wallet using PIN or biometrics.

## Documentation (Click to Open)

- [SDK & API Integration Guide](./docs/SDK_INTEGRATION.md) — `window.SimiSDK`, script attributes, EVM (EIP-1193 / EIP-6963), Solana, TRON, TON, and Bitcoin PSBT
- [WalletConnect v2 Integration Guide](./docs/WALLETCONNECT.md) — Pairing URIs, deep links, EVM + 23 non-EVM CAIP-2 namespaces, supported methods, and dApp checklist
- [Connections & Security Architecture](./docs/CONNECTIONS_AND_PROTOCOLS.md) — In-app browser, browser extension, popup SDK, encrypted mobile relay, and WalletConnect v2 overview
- [Security Policy](./SECURITY.md) — Vulnerability disclosure and non-custodial security model

## Code Examples (Click to Open)

- [Vanilla HTML / JavaScript Demo](./examples/vanilla-html/index.html)
- [React / Wagmi v2 Configuration](./examples/react-wagmi/wagmi-config.ts)
- [WalletConnect v2 dApp Example](./examples/walletconnect/connect-dapp.ts)

## License

Documentation and examples in this repository are released under the [MIT License](./LICENSE).

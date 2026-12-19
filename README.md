# Simi Wallet — Developer SDK & Integration Docs

Public integration documentation, examples, and connection specifications for **Simi Wallet**, a self-custodial multi-chain wallet supporting Bitcoin, Ethereum, Solana, TRON, TON, and **139+ blockchains**.

> **Note:** This repository contains public developer documentation, SDK usage guides, and integration examples only. The core Simi Wallet application, backend services, and administrative infrastructure remain private for security.

## Official Links

- **Web App / SDK Host:** https://simiwallets.sincenetwork.com
- **SDK Script (v2.0.2):** `https://simiwallets.sincenetwork.com/sdk.js`
- **Interactive Playground:** https://simiwallets.sincenetwork.com/sdk-playground.html
- **Android Listing:** https://play.google.com/store/apps/details?id=com.sincenetwork.simiwallet
- **Security Policy:** See [`SECURITY.md`](./SECURITY.md)

## Quick Start (One Line of Code)

Drop this script tag into any HTML page to add a **Connect Simi Wallet** button that works across desktop, mobile, PWA, in-app browser, and extension:

```html
<script
  src="https://simiwallets.sincenetwork.com/sdk.js"
  data-key="simi_pk_YOUR_SITE_KEY"
  data-chains="all"
  data-chain="1"
  data-button
></script>
```

You can generate a free site label key (`simi_pk_...`) inside **Simi Wallet → Settings → Developer & Integrate SDK**.

> Keys are public site identifiers only. No transaction or signature can ever run without the user approving it inside Simi Wallet using their PIN or biometrics.

## Documentation

- [SDK & API Integration Guide](./docs/SDK_INTEGRATION.md) — `window.SimiSDK`, script attributes, EVM (EIP-1193 / EIP-6963), Solana, TRON, TON, and Bitcoin PSBT
- [Connections & Protocols](./docs/CONNECTIONS_AND_PROTOCOLS.md) — How injected providers, popups, mobile encrypted relay, and WalletConnect v2 work
- [Security Policy](./SECURITY.md) — Security architecture and responsible disclosure

## Examples

- [Vanilla HTML / JavaScript Demo](./examples/vanilla-html/index.html)
- [React / Wagmi v2 Configuration](./examples/react-wagmi/wagmi-config.ts)

## Key Developer Features

- **Universal EIP-1193 + EIP-6963:** Works natively with ethers.js, viem, wagmi v2, RainbowKit v2, Reown AppKit, Dynamic, and ConnectKit.
- **No Extension Required:** Automatically uses the injected extension / in-app browser provider when available, or opens an official Simi Wallet approval popup.
- **Multi-Chain Support:** EVM chains (live metadata from `chainid.network`) plus Solana, TRON, TON (`wallet-v4R2` custom SDK), and Bitcoin native SegWit (PSBT flow).
- **Non-Custodial by Design:** Private keys and recovery phrases never leave the wallet window or enter the dApp frame.

## License

Documentation and integration examples in this repository are released under the [MIT License](./LICENSE).

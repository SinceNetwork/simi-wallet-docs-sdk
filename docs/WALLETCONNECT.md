# WalletConnect v2 Integration Guide

Simi Wallet supports **WalletConnect v2** pairing so any web or mobile dApp can connect securely, request only the chains and methods it needs, and have users approve every action with PIN or biometrics.

← Back to [README](../README.md) · Related: [SDK Integration](./SDK_INTEGRATION.md) · [Connections Overview](./CONNECTIONS_AND_PROTOCOLS.md)

---

## 1. Pairing URLs & Deep Links

Users can connect their dApp to Simi Wallet via QR code scan, pasting the `wc:` URI inside **DApps**, or using pairing links:

| Mode | URL / URI Format |
| --- | --- |
| **Web Pairing URL** | `https://simiwallets.sincenetwork.com/dapps?uri=<URL-encoded wc: URI>` |
| **Alternate Query Param** | `https://simiwallets.sincenetwork.com/dapps?wc_uri=<URL-encoded wc: URI>` |
| **Native App Deep Link** | `simiwallet://wc?uri=<URL-encoded wc: URI>` |
| **Standard WalletConnect URI** | `wc:<topic>@2?relay-protocol=irn&symKey=<64-hex-key>` |

### Pairing URI Rules
- Must be a valid **WalletConnect v2** URI (`@2`) using `relay-protocol=irn`.
- Must include a valid 64-character hex `symKey` and not be expired (`expiryTimestamp`).
- Keep the full URI intact (do not truncate at `&`).

---

## 2. Wallet Metadata & Identity

| Field | Value |
| --- | --- |
| Name | `Simi Wallet` |
| URL | `https://simiwallets.sincenetwork.com` |
| Icon | `https://simiwallets.sincenetwork.com/icons/icon-512x512.png` |
| Native Redirect | `simiwallet://` |
| Extension EIP-6963 RDNS | `com.simi.wallet` |
| Web SDK EIP-6963 RDNS | `com.simi.wallet.web` |

---

## 3. Supported EVM Namespace (`eip155`)

Simi Wallet builds EVM WalletConnect sessions dynamically using **requested-only namespaces** (it grants only the chains and methods your dApp requests that are supported by the registry and approved by the user).

### EVM Methods
- `eth_sendTransaction`
- `personal_sign`
- `eth_signTypedData`
- `eth_signTypedData_v3`
- `eth_signTypedData_v4`
- `wallet_switchEthereumChain`
- `wallet_addEthereumChain`

> **Security note:** Raw `eth_sign` is intentionally excluded from WalletConnect namespaces to protect users from blind hash signing. Use `personal_sign` or `eth_signTypedData_v4` instead.

### EVM Events
- `chainChanged`
- `accountsChanged`

---

## 4. Supported Non-EVM Namespaces (23 Networks)

Non-EVM namespaces are negotiated strictly when your dApp requests them and the connected wallet holds an address for that chain:

| Network | CAIP-2 Chain ID | Supported Methods |
| --- | --- | --- |
| **Solana** | `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp` | `solana_signTransaction`, `solana_signMessage`, `solana_signAndSendTransaction`, `solana_signAllTransactions` |
| **TRON** | `tron:0x2b6653dc` | `tron_signTransaction`, `tron_signMessage` |
| **TON** | `ton:-239` | `ton_sendTransaction`, `ton_signTransaction` *(wallet-v4R2; no `ton_signData`)* |
| **Bitcoin** | `bip122:000000000019d6689c085ae165831e93` | `sendTransfer`, `signMessage` |
| **Litecoin** | `bip122:12a765e31ffd4059bada1e25190f6e98` | `sendTransfer`, `signMessage` |
| **Dogecoin** | `bip122:1a91e3dace36e2be3bf030a65679fe82` | `sendTransfer`, `signMessage` |
| **Bitcoin Cash** | `bip122:000000000000000000651ef99cb9fcbe` | `sendTransfer`, `signMessage` |
| **Dash** | `bip122:000007d91d1254d60e2dd1ae58038307` | `sendTransfer`, `signMessage` |
| **XRP Ledger** | `xrpl:0` | `xrpl_signTransaction` |
| **Cosmos Hub** | `cosmos:cosmoshub-4` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Osmosis** | `cosmos:osmosis-1` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Celestia** | `cosmos:celestia` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Sei** | `cosmos:pacific-1` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **dYdX Chain** | `cosmos:dydx-mainnet-1` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Akash** | `cosmos:akashnet-2` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Injective** | `cosmos:injective-1` | `cosmos_getAccounts`, `cosmos_signDirect`, `cosmos_signAmino`, `cosmos_sendTransaction` |
| **Polkadot** | `polkadot:91b171bb158e2d3848fa23a9f1c25182` | `polkadot_signTransaction`, `polkadot_signMessage` |
| **NEAR** | `near:mainnet` | `near_signAndSendTransaction`, `near_signMessage` |
| **Aptos** | `aptos:1` | `aptos_signTransaction`, `aptos_signAndSubmitTransaction`, `aptos_signMessage` |
| **Sui** | `sui:mainnet` | `sui_signTransaction`, `sui_signAndExecuteTransaction`, `sui_signPersonalMessage` |
| **Stellar** | `stellar:pubnet` | `stellar_signXDR`, `stellar_signAndSubmitXDR` |
| **Tezos** | `tezos:mainnet` | `tezos_getAccounts`, `tezos_sign` |
| **Algorand** | `algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73k` | `algo_signTxn` |

> **Integration Best Practice:** Request optional chains inside `optionalNamespaces` rather than forcing all chains into `requiredNamespaces` so users can connect seamlessly even if they do not hold every chain. Test your exact target chain and signing method end-to-end before launching to production.

---

## 5. Security & Session Behavior

- **Requested-only permissions:** Sessions only receive the chains, methods, and events explicitly requested and approved.
- **Verify API checks:** Domains flagged as malicious or domain-mismatched are blocked at the proposal screen; unknown origins display a warning.
- **Explicit wallet binding:** Sessions stay bound to the approved wallet (standard EOA or Multi-Sig Vault). Changing the active wallet does not silently swap permissions on an open session — reconnect to switch identity.
- **Mandatory user authentication:** Every session approval, message signature, and transaction requires PIN or biometric confirmation.
- **Approval Guard support:** Unlimited ERC-20 token approvals and NFT `setApprovalForAll` requests are flagged and can be blocked if the user enabled **Block unlimited approvals**.
- **Clean disconnects:** Disconnecting from either the dApp or **Simi Wallet → Connected Apps / DApps** immediately removes the session binding.

---

## 6. Code Example

See the runnable WalletConnect v2 SignClient example: [`examples/walletconnect/connect-dapp.ts`](../examples/walletconnect/connect-dapp.ts)

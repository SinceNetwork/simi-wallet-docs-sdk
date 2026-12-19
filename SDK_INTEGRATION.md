# Simi Wallet SDK & API Integration Guide

SDK Version: **2.0.2**  
Script URL: `https://simiwallets.sincenetwork.com/sdk.js`

---

## 1. Script Tag Attributes

```html
<script
  src="https://simiwallets.sincenetwork.com/sdk.js"
  data-key="simi_pk_YOUR_SITE_KEY"
  data-chains="all"
  data-chain="1"
  data-button
></script>
```

| Attribute | Required | Description |
| --- | --- | --- |
| `data-key` | Recommended | Public site identifier (`simi_pk_...`) generated inside Simi Wallet Settings. |
| `data-chains` | Optional | `"all"` (default) or comma-separated allowed chain IDs (decimal or hex, e.g. `"1,56,137,8453"`). |
| `data-chain` | Optional | Starting default EVM chain ID (e.g. `1` for Ethereum, `8453` for Base, `56` for BSC). |
| `data-button` | Optional | Automatically renders a styled **Connect Simi Wallet** button right after the script tag. |
| `data-wallet-host` | Optional | Must match an official trusted Simi Wallet origin; untrusted values are ignored. |

---

## 2. JavaScript API (`window.SimiSDK`)

Once `sdk.js` loads, `window.SimiSDK` is globally available.

### Properties

| Property | Type | Description |
| --- | --- | --- |
| `SimiSDK.version` | `string` | SDK version (`"2.0.2"`). |
| `SimiSDK.host` | `string` | Official wallet origin used for approval popups. |
| `SimiSDK.address` | `string \| null` | Currently connected EVM address. |
| `SimiSDK.addresses` | `object` | Connected addresses across chains (`evm`, `solana`, `tron`, `ton`, etc.). |
| `SimiSDK.ethereum` | `EIP1193Provider` | Popup-backed EIP-1193 provider instance. |

### Core Methods

```js
// Detect if the Simi extension or in-app browser provider is injected
const installed = SimiSDK.isInstalled();

// Get the active provider (injected first, otherwise popup provider)
const provider = SimiSDK.getProvider();

// Connect wallet (must be called inside a user click handler to avoid popup blockers)
const { address, accounts, chainId, addresses } = await SimiSDK.connect();

// Check if a chain ID is allowed by data-chains
const allowed = SimiSDK.isChainAllowed(8453);

// Switch or add any EVM chain (live metadata resolved via chainid.network)
await SimiSDK.switchChain(8453);

// Sign a plain-text message (personal_sign)
const signature = await SimiSDK.signMessage('Sign in to MyDApp');

// Send an EVM transaction
const txHash = await SimiSDK.sendTransaction({
  to: '0x0000000000000000000000000000000000000000',
  value: '0x0',
});

// Generic guarded EIP-1193 request
const blockNumber = await SimiSDK.request({ method: 'eth_blockNumber' });

// Events
SimiSDK.on('connect', (info) => console.log('Connected:', info));
SimiSDK.on('accountsChanged', (accounts) => console.log('Accounts:', accounts));
SimiSDK.on('chainChanged', (chainId) => console.log('Chain:', chainId));
SimiSDK.on('disconnect', () => console.log('Disconnected'));

// Disconnect & clear session
await SimiSDK.disconnect();
```

---

## 3. Supported EIP-1193 Methods

### Signing & State-Changing Methods (Always Require User Approval)
- `eth_requestAccounts`
- `wallet_requestPermissions`
- `wallet_revokePermissions`
- `wallet_switchEthereumChain`
- `wallet_addEthereumChain`
- `eth_sendTransaction`
- `personal_sign`
- `eth_sign`
- `eth_signTypedData`
- `eth_signTypedData_v3`
- `eth_signTypedData_v4`

### Read-Only JSON-RPC Methods (Forwarded to Public Chain RPCs)
`eth_blockNumber`, `eth_call`, `eth_estimateGas`, `eth_feeHistory`, `eth_gasPrice`, `eth_maxPriorityFeePerGas`, `eth_blobBaseFee`, `eth_getBalance`, `eth_getCode`, `eth_getStorageAt`, `eth_getProof`, `eth_getLogs`, `eth_getTransactionCount`, `eth_getTransactionByHash`, `eth_getTransactionByBlockHashAndIndex`, `eth_getTransactionByBlockNumberAndIndex`, `eth_getTransactionReceipt`, `eth_getBlockByHash`, `eth_getBlockByNumber`, `eth_getBlockTransactionCountByHash`, `eth_getBlockTransactionCountByNumber`, `eth_getBlockReceipts`, `eth_syncing`, `eth_protocolVersion`, `net_listening`, `web3_clientVersion`, `web3_sha3`.

> Any unrecognized or unsupported JSON-RPC method is rejected with error code `4200`.

---

## 4. EIP-6963 Discovery

Simi Wallet announces itself via EIP-6963 so Wagmi v2, RainbowKit v2, Reown AppKit, Dynamic, and ConnectKit detect it automatically:

| Field | Value |
| --- | --- |
| Injected `rdns` | `com.simi.wallet` |
| Web SDK Popup `rdns` | `com.simi.wallet.web` |
| Name | `Simi Wallet` |

```js
window.addEventListener('eip6963:announceProvider', (event) => {
  if (event.detail?.info?.rdns === 'com.simi.wallet') {
    const simiProvider = event.detail.provider;
    console.log('Simi Wallet detected:', simiProvider);
  }
});
window.dispatchEvent(new Event('eip6963:requestProvider'));
```

---

## 5. Non-EVM Integrations

### Solana
```js
const { address } = await SimiSDK.solana.connect();
const msgSig = await SimiSDK.solana.signMessage('Hello from Solana dApp');

// Pass a @solana/web3.js Transaction or VersionedTransaction
const signedTx = await SimiSDK.solana.signTransaction(tx);
const { signature } = await SimiSDK.solana.signAndSendTransaction(tx);
```

### TRON
```js
const { address } = await SimiSDK.tron.connect();
const sig = await SimiSDK.tron.signMessage('Hello from TRON dApp');
const signedTx = await SimiSDK.tron.signTransaction(unsignedTronTx);
const result = await SimiSDK.tron.sendTransaction(unsignedTronTx);
```

### TON (Custom SDK — wallet-v4R2)
```js
// Note: TON uses Simi's custom SDK for wallet-v4R2 on mainnet ('-239').
// TON Connect session transport and arbitrary signData / ton_proof are not supported.
const { address } = await SimiSDK.ton.connect();

const result = await SimiSDK.ton.sendTransaction({
  from: address,
  network: '-239',
  validUntil: Math.floor(Date.now() / 1000) + 300,
  messages: [
    {
      address: recipientAddress,
      amount: '10000000', // nanotons (0.01 TON)
      // Optional: base64 BOC payload & stateInit
    },
  ],
});
// Supports 1–4 messages per transaction.
// result: { boc, hash, status: 'submitted' } — submitted is not final confirmation.
const signedOnly = await SimiSDK.ton.signTransaction(txRequest);
```

Capabilities object exposed by `SimiSDK.ton.capabilities`:
```json
{
  "network": "-239",
  "maxMessages": 4,
  "sendTransaction": true,
  "signTransaction": true,
  "signData": false
}
```

### Bitcoin (PSBT Flow)
Simi Wallet signs native SegWit (`BIP-84`, `m/84'/0'/0'/0/0`) transactions in-wallet. dApps should build an unsigned **BIP-174 PSBT** (base64), present it via QR code or copy/paste, and let the user inspect outputs/fees and sign inside Simi Wallet with PIN or biometrics.

---

## 6. Common Error Codes

| Code | Meaning |
| --- | --- |
| `4001` | User rejected the request or closed the approval window. |
| `4100` | Site not connected, permission revoked, popup blocked, or account mismatch. |
| `4200` | Unsupported RPC method. |
| `4901` | Chain is not allowed by `data-chains` or transaction `chainId` mismatch. |
| `4902` | Unrecognized EVM chain ID — prompt `wallet_addEthereumChain`. |
| `-32002` | Another approval request is already open and awaiting user action. |

// Simi Wallet announces itself via EIP-6963 (rdns: "com.simi.wallet" / "com.simi.wallet.web").
// Wagmi v2, RainbowKit v2, Reown AppKit, Dynamic, and ConnectKit detect it automatically.
import { createConfig, http } from 'wagmi';
import { mainnet, base, bsc, polygon, arbitrum } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const wagmiConfig = createConfig({
  chains: [mainnet, base, bsc, polygon, arbitrum],
  multiInjectedProviderDiscovery: true,
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
    [base.id]: http(),
    [bsc.id]: http(),
    [polygon.id]: http(),
    [arbitrum.id]: http(),
  },
});

// Optional: load the universal popup SDK script once in your app's index.html:
// <script src="https://simiwallets.sincenetwork.com/sdk.js" data-key="simi_pk_YOUR_SITE_KEY" data-chains="all" data-chain="1"></script>

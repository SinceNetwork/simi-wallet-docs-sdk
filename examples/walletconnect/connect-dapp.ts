// WalletConnect v2 example for connecting a dApp to Simi Wallet.
// Install: npm install @walletconnect/sign-client
import SignClient from '@walletconnect/sign-client';

const PROJECT_ID = 'YOUR_WALLETCONNECT_CLOUD_PROJECT_ID'; // Get from https://dashboard.walletconnect.com

export async function connectSimiViaWalletConnect() {
  const client = await SignClient.init({
    projectId: PROJECT_ID,
    metadata: {
      name: 'My dApp',
      description: 'Example dApp connected with Simi Wallet via WalletConnect v2',
      url: window.location.origin,
      icons: [`${window.location.origin}/icon.png`],
    },
  });

  // Use optionalNamespaces for chains that are not strictly mandatory
  const { uri, approval } = await client.connect({
    requiredNamespaces: {
      eip155: {
        chains: ['eip155:1'],
        methods: [
          'eth_sendTransaction',
          'personal_sign',
          'eth_signTypedData_v4',
          'wallet_switchEthereumChain',
        ],
        events: ['chainChanged', 'accountsChanged'],
      },
    },
    optionalNamespaces: {
      eip155: {
        chains: ['eip155:56', 'eip155:137', 'eip155:8453', 'eip155:42161'],
        methods: ['eth_sendTransaction', 'personal_sign', 'eth_signTypedData_v4'],
        events: ['chainChanged', 'accountsChanged'],
      },
      solana: {
        chains: ['solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp'],
        methods: ['solana_signMessage', 'solana_signTransaction'],
        events: ['accountsChanged', 'chainChanged'],
      },
      ton: {
        chains: ['ton:-239'],
        methods: ['ton_sendTransaction', 'ton_signTransaction'],
        events: ['accountsChanged'],
      },
    },
  });

  if (uri) {
    // Option A: Render `uri` as a QR code for the user to scan inside Simi Wallet -> DApps
    // Option B: Deep-link directly on mobile or web:
    const webPairingUrl = `https://simiwallets.sincenetwork.com/dapps?uri=${encodeURIComponent(uri)}`;
    const nativeDeepLink = `simiwallet://wc?uri=${encodeURIComponent(uri)}`;
    console.log({ uri, webPairingUrl, nativeDeepLink });
  }

  // Wait for the user to review & approve inside Simi Wallet (PIN / Biometrics)
  const session = await approval();
  const evmAccount = session.namespaces.eip155?.accounts?.[0]?.split(':')[2];
  console.log('Connected topic:', session.topic, 'EVM account:', evmAccount);

  // Example: Request personal_sign
  if (evmAccount) {
    const messageHex =
      '0x' +
      Array.from(new TextEncoder().encode('Sign in to My dApp'))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

    const signature = await client.request({
      topic: session.topic,
      chainId: 'eip155:1',
      request: {
        method: 'personal_sign',
        params: [messageHex, evmAccount],
      },
    });
    console.log('Signature:', signature);
  }

  // Clean disconnect
  // await client.disconnect({
  //   topic: session.topic,
  //   reason: { code: 6000, message: 'User disconnected' },
  // });

  return { client, session };
}

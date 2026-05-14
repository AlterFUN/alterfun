'use client';

import { PrivyProvider as PrivyBaseProvider } from '@privy-io/react-auth';
import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';
import { createSolanaRpc, createSolanaRpcSubscriptions } from '@solana/kit';
import { SessionProvider } from 'next-auth/react';

const solanaConnectors = toSolanaWalletConnectors({
  // By default, shouldAutoConnect is enabled
  shouldAutoConnect: true,
});

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  const privyClientId = process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID;

  if (!privyAppId || !privyClientId) {
    return (
      <SessionProvider refetchOnWindowFocus={false} refetchInterval={0}>
        {children}
      </SessionProvider>
    );
  }

  return (
    <SessionProvider refetchOnWindowFocus={false} refetchInterval={0}>
      <PrivyBaseProvider
        appId={privyAppId}
        clientId={privyClientId}
        config={{
          appearance: {
            logo: '/images/logo_purple.svg',
            theme: 'light',
            walletChainType: 'solana-only',
            // walletList: ["solflare", "phantom", "backpack"],
          },
          loginMethods: ['email', 'google'],
          embeddedWallets: {
            solana: {
              createOnLogin: 'all-users',
            },
          },
          solana: {
            rpcs: {
              'solana:mainnet': {
                rpc: createSolanaRpc('https://api.mainnet-beta.solana.com'),
                rpcSubscriptions: createSolanaRpcSubscriptions(
                  'wss://api.mainnet-beta.solana.com',
                ),
              },
              'solana:devnet': {
                rpc: createSolanaRpc('https://api.devnet.solana.com'),
                rpcSubscriptions: createSolanaRpcSubscriptions(
                  'wss://api.devnet.solana.com',
                ),
              },
            },
          },
          externalWallets: {
            solana: {
              connectors: solanaConnectors,
            },
          },
        }}
      >
        {children}
      </PrivyBaseProvider>
    </SessionProvider>
  );
}

'use client';

import { useLogin, useLogout, usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { signIn, signOut, useSession } from 'next-auth/react';

export function useAccount() {
  const router = useRouter();

  const { user, ready, authenticated } = usePrivy();
  const { data: session, update: updateSession, status } = useSession();

  const { login } = useLogin({
    onComplete: async ({ user }) => {
      if (!user) return;

      const loginData = {
        did: user.id,
        email: user.email?.address ?? user.google?.email,
        wallet_address: user.wallet?.address,
      };

      await signIn('privy', {
        ...loginData,
        redirect: false,
      });
      router.refresh();
    },
  });

  const { logout } = useLogout({
    onSuccess: async () => {
      await signOut({ redirect: false });
      router.push('/');
    },
  });

  return {
    session,
    user,
    ready,
    authenticated,
    updateSession,
    login,
    logout,
    status,
  };
}

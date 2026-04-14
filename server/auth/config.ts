import type { DefaultSession, NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

function resolveAppBaseUrl() {
  if (process.env.NEXTAUTH_URL) return process.env.NEXTAUTH_URL;
  if (process.env.AUTH_URL) return process.env.AUTH_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      did: string;
      email: string;
      wallet_address: string;
      username?: string;
    } & DefaultSession["user"];
  }

  interface User {
    did: string;
    wallet_address: string;
    username?: string;
  }
}

/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authConfig = {
  providers: [
    CredentialsProvider({
      id: "privy",
      name: "Privy",
      credentials: {
        did: { label: "Privy ID", type: "text" },
        email: { label: "Email", type: "text" },
        wallet_address: { label: "Wallet Address", type: "text" },
      },
      async authorize(credentials) {
        const did = credentials?.did as string;
        const email = credentials?.email as string;
        const wallet_address = credentials?.wallet_address as string;

        if (!did || !wallet_address || !email) {
          return null;
        }

        const response = {
          id: did,
          did: did,
          email: email,
          wallet_address: wallet_address,
          username: "",
        };

        return response;
      },
    }),
  ],
  callbacks: {
    signIn: async ({ user }) => {
      try {
        // Delegate entirely to /api/users/create which is idempotent:
        // it checks for an existing user THEN creates one if absent.
        // Doing the check here too would create a race window → duplicate rows.
        const baseUrl = resolveAppBaseUrl();
        const createUserRes = await fetch(`${baseUrl}/api/users/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            did: user.did,
            email: user.email,
            wallet_address: user.wallet_address,
          }),
        });

        if (!createUserRes.ok) {
          const errText = await createUserRes.text().catch(() => "");
          console.error("[Auth/signIn] Failed to create or fetch registered user:", {
            status: createUserRes.status,
            body: errText,
          });
        }
      } catch (e) {
        console.error("[Auth/signIn] Error while creating registered user:", e);
      }
      return true;
    },
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.did = user.did;
        token.email = user.email;
        token.wallet_address = user.wallet_address;
        token.username = user.username;
      }
      return token;
    },
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.id as string,
        did: token.did as string,
        email: token.email as string,
        wallet_address: token.wallet_address as string,
        username: token.username as string | undefined,
      },
    }),
  },
  trustHost: true,
} satisfies NextAuthConfig;

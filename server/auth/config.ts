import { strapiClient } from "@/utils";
import type { DefaultSession, NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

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
        const registeredUsers = strapiClient.collection("registered-users");
        const existing = await registeredUsers.find({
          filters: {
            email: user.email,
          },
        });
        
        // Check if user already exists
        const userExists = existing?.data && existing.data.length > 0;
        
        if (!userExists) {
          await fetch(`${process.env.NEXTAUTH_URL}/api/users/create`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              did: user.did,
              email: user.email,
              wallet_address: user.wallet_address,
            }),
          });
        }
      } catch (e) {
        console.log("Error in signIn callback:", e);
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

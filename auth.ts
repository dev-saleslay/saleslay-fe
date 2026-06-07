import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

import { DASHBOARD_DUMMY_MODE } from "@/config/dashboard-dummy.config";

/**
 * Auth options on the frontend.
 *
 * The frontend does NOT run its own NextAuth handler — all auth API routes
 * (/api/auth/*) are proxied to the backend via next.config.ts rewrites.
 *
 * This file exists only so that `getServerSession(authOptions)` can decode the
 * JWT cookie set by the backend, allowing server components (e.g. Navbar) to
 * read the current session without an extra network round-trip.
 *
 * The secret MUST match AUTH_SECRET in saleslay-be exactly.
 */

const providers: NextAuthOptions["providers"] = [];

if (DASHBOARD_DUMMY_MODE) {
  providers.push(
    Credentials({
      id: "preview",
      name: "Dashboard preview",
      credentials: {},
      async authorize() {
        return {
          id: "preview-user-local",
          name: "Preview user",
          email: "preview@saleslay.local",
          image: null,
        };
      },
    }),
  );
} else {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  );
}

export const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name ?? session.user.name;
        session.user.email = token.email ?? session.user.email;
        session.user.image = (token.picture as string | null | undefined) ?? session.user.image;
      }
      return session;
    },
  },
};

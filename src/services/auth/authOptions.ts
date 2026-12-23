import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { TRole } from "@/src/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_BASE_API_URL ||
  process.env.BASE_API_URL ||
  "http://localhost:5000/api";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      role: TRole;
      avatarUrl?: string | null;
      accessToken: string;
    };
  }

  interface User {
    id: string;
    name?: string | null;
    email?: string | null;
    role: TRole;
    avatarUrl?: string | null;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: TRole;
    avatarUrl?: string | null;
    accessToken: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Email and password are required");
        }

        const res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });

        const result = await res.json();
        if (!res.ok || !result?.success) {
          throw new Error(result?.message || "Invalid email or password");
        }

        return {
          id: result.data.user.id,
          name: result.data.user.name,
          email: result.data.user.email,
          role: result.data.user.role,
          avatarUrl: result.data.user.avatarUrl,
          accessToken: result.data.accessToken,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60,
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        if (!account.id_token) {
          return "/login?error=GoogleTokenMissing";
        }

        try {
          const res = await fetch(`${API_BASE_URL}/auth/google`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken: account.id_token }),
          });
          const result = await res.json();

          if (!res.ok || !result?.success) {
            const msg = encodeURIComponent(result?.message || "Google login failed");
            return `/login?error=${msg}`;
          }

          user.id = result.data.user.id;
          user.name = result.data.user.name;
          user.email = result.data.user.email;
          user.role = result.data.user.role;
          user.avatarUrl = result.data.user.avatarUrl;
          user.accessToken = result.data.accessToken;
          return true;
        } catch {
          return "/login?error=GoogleAuthUnavailable";
        }
      }

      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.avatarUrl = user.avatarUrl;
        token.accessToken = user.accessToken;
      }

      if (trigger === "update" && session?.user) {
        token.name = session.user.name ?? token.name;
        token.avatarUrl = session.user.avatarUrl ?? token.avatarUrl;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.avatarUrl = token.avatarUrl;
        session.user.accessToken = token.accessToken;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

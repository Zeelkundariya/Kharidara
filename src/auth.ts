import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { verifyPassword } from "@/lib/auth/password";
import { UserModel } from "@/lib/db/models/User";
import { connectDB } from "@/lib/db/mongoose";
import type { UserRole } from "@/types/auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Email and Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        portal: { label: "Portal", type: "text" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "")
          .trim()
          .toLowerCase();
        const password = String(credentials?.password ?? "");
        const portal = String(credentials?.portal ?? "user");

        if (!email || !password) {
          return null;
        }

        await connectDB();
        const user = await UserModel.findOne({ email });
        if (!user || !user.password) {
          return null;
        }

        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
          return null;
        }

        const dbRole = (user.role as UserRole) || "USER";

        // Server-verified portal check: Admin login requires ADMIN role in DB.
        if (portal === "admin" && dbRole !== "ADMIN") {
          return null;
        }

        return {
          id: String(user._id),
          name: user.name,
          email: user.email,
          role: dbRole,
        };
      },
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_ID || "",
      clientSecret: process.env.AUTH_GOOGLE_SECRET || "",
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        await connectDB();
        const existing = await UserModel.findOne({
          email: user.email.toLowerCase(),
        });

        if (!existing) {
          const created = await UserModel.create({
            name: user.name || "Google User",
            email: user.email.toLowerCase(),
            role: "USER",
            provider: "google",
          });
          user.id = String(created._id);
          user.role = "USER";
        } else {
          user.id = String(existing._id);
          user.role = (existing.role as UserRole) || "USER";
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user.role as UserRole) || "USER";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id || token.sub || "");
        session.user.role = (token.role as UserRole) || "USER";
      }
      return session;
    },
  },
});

import type { NextAuthConfig } from "next-auth";
import { Role } from "@/generated/prisma";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");

      if (isOnAdmin) {
        if (isLoggedIn) {
          // Chỉ cho phép tài khoản có Role là ADMIN truy cập
          return auth.user.role === Role.ADMIN;
        }
        // Chưa đăng nhập sẽ bị đẩy về trang login
        return false;
      }

      const isOnLogin = nextUrl.pathname.startsWith("/login");
      if (isOnLogin && isLoggedIn) {
        // Đã đăng nhập rồi mà vào trang login thì đưa thẳng qua trang admin
        return Response.redirect(new URL("/admin", nextUrl));
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as any;
      }
      return session;
    },
  },
  providers: [], // Sẽ được khai báo chi tiết tại auth.ts (Node.js runtime)
} satisfies NextAuthConfig;

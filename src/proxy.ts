import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Chỉ chạy Proxy trên các trang chính, loại trừ ảnh, static assets và API endpoints
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico|hero.png).*)"],
};

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Coffee, Mail, Lock, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Email hoặc mật khẩu không chính xác.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch (err) {
      console.error("Login submission error:", err);
      setError("Đã xảy ra lỗi hệ thống khi kết nối.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] px-4 py-20 flex items-center justify-center">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-[120px]" />

      <div className="w-full max-w-md bg-card border border-border/20 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
            <Coffee className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-2xl font-light tracking-wide">Đăng Nhập Hệ Thống</h1>
          <p className="text-muted-foreground font-light text-xs mt-2">
            Đăng nhập tài khoản của bạn để quản lý đặt bàn và thực đơn.
          </p>
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-xl p-3 mb-6 font-light">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-muted-foreground" /> Email tài khoản
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="name@example.com"
              className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-muted-foreground" /> Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
              value={formData.password}
              onChange={handleInputChange}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-primary text-primary-foreground py-6 text-sm font-semibold shadow-lg shadow-primary/10 hover:bg-primary/95 transition-all mt-6"
          >
            {isSubmitting ? "Đang xử lý..." : "Đăng Nhập"}
          </Button>
        </form>

        <div className="mt-6 text-center border-t border-border/10 pt-4">
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            * Tài khoản dùng thử của Admin: <br />
            <span className="font-semibold text-foreground">admin@midnightbrew.com</span> / mật khẩu: <span className="font-semibold text-foreground">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
}

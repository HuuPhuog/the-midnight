"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Coffee, LayoutDashboard, Utensils, CalendarRange, FileText, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const userName = session?.user?.name || "Administrator";
  const userEmail = session?.user?.email || "admin@midnightbrew.com";
  const avatarChar = userName.charAt(0).toUpperCase();

  const menuItems = [
    {
      label: "Tổng Quan",
      icon: LayoutDashboard,
      href: "/admin",
    },
    {
      label: "Thực Đơn",
      icon: Utensils,
      href: "/admin/menu",
    },
    {
      label: "Đặt Bàn",
      icon: CalendarRange,
      href: "/admin/reservations",
    },
    {
      label: "Bài Đăng Blog",
      icon: FileText,
      href: "/admin/blogs",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border/20 bg-card hidden md:flex flex-col justify-between p-6">
        <div className="space-y-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-md font-bold tracking-wider text-primary">
            <Coffee className="h-5 w-5" />
            <span className="font-serif text-sm">MIDNIGHT ADMIN</span>
          </Link>

          {/* Nav items */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/10"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom actions */}
        <div className="space-y-4 border-t border-border/10 pt-4">
          <div className="flex items-center gap-3 px-2 text-xs">
            <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              {avatarChar}
            </div>
            <div>
              <p className="font-semibold">{userName}</p>
              <p className="text-[10px] text-muted-foreground font-light">{userEmail}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive text-xs font-semibold gap-2"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="h-4 w-4" /> Thoát Admin
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-border/20 bg-card flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            {/* Mobile Logo placeholder or Page Title */}
            <h2 className="text-sm font-bold tracking-wider text-muted-foreground uppercase">
              Hệ Thống Quản Trị
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] border border-primary/20 bg-primary/5 text-primary px-2.5 py-0.5 rounded-full font-semibold">
              Live Connection
            </span>
          </div>
        </header>

        {/* Page children */}
        <main className="flex-1 p-6 md:p-8 bg-background/50 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LofiPlayer } from "@/components/lofi-player";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
      {/* Premium Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/20 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Image src="/images/logo/logo.png" alt="Midnight Brew Logo" width={32} height={32} className="rounded-lg" />
              <span className="font-serif text-lg font-bold tracking-wider">MIDNIGHT BREW</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/80">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/menu" className="hover:text-primary transition-colors">Menu</Link>
              <Link href="/reservation" className="hover:text-primary transition-colors">Reservation</Link>
              <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" className="hidden sm:inline-flex rounded-full text-xs font-semibold hover:border-primary/40 hover:text-primary">
                Sign In
              </Button>
            </Link>
            <Link href="/reservation">
              <Button className="rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg shadow-primary/20 hover:bg-primary/95">
                Book a Table
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">{children}</main>

      {/* Cozy Footer */}
      <footer className="border-t border-border/20 bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-2 mb-4 text-foreground/90">
            <Image src="/images/logo/logo.png" alt="Midnight Brew Logo" width={24} height={24} className="rounded" />
            <span className="font-serif font-bold tracking-wider">MIDNIGHT BREW</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Midnight Brew. Inspired by Japanese Night Cafe style. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Lofi Ambient Player */}
      <LofiPlayer />
    </div>
  );
}

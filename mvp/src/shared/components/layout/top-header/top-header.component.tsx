"use client";

import { ShoppingCart, Home, Search, FileText, User, Layers } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/infrastructure/store/cart";
import { useEffect, useState } from "react";

export function TopHeader() {
  const { items } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { href: "/", label: "Início", icon: <Home className="h-4 w-4" /> },
    { href: "/search", label: "Buscar", icon: <Search className="h-4 w-4" /> },
    { href: "/kits", label: "Kits", icon: <Layers className="h-4 w-4" /> },
    { href: "/cart", label: "Orçamento", icon: <FileText className="h-4 w-4" /> },
    { href: "/profile", label: "Perfil", icon: <User className="h-4 w-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <Link href="/" aria-label="Limão.com - Início" className="shrink-0">
          <Image src="/limaocoom.png" alt="Limão.com" width={320} height={100} className="h-9 sm:h-10 w-auto" priority />
        </Link>

        {/* Desktop & Tablet Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Tablet Navigation Menu (Icons or Compact view) */}
        <nav className="hidden md:flex lg:hidden items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                title={link.label}
                className={`flex items-center gap-1 px-2 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                {link.icon}
                <span className="hidden xl:inline">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link href="/cart">
            <Button variant="outline" size="sm" className="relative rounded-xl border-muted font-bold text-xs gap-2">
              <ShoppingCart className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">Ver Orçamento</span>
              {mounted && totalItems > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-extrabold px-1">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

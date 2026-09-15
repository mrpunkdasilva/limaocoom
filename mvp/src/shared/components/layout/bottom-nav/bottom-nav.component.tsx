"use client";

import { Home, Search, FileText, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 w-full bg-background border-t pb-safe md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        <NavItem href="/" icon={<Home />} label="Início" active={pathname === "/"} />
        <NavItem href="/search" icon={<Search />} label="Busca" active={pathname === "/search"} />
        <NavItem href="/cart" icon={<FileText />} label="Orçamento" active={pathname === "/cart"} />
        <NavItem href="/profile" icon={<User />} label="Perfil" active={pathname === "/profile"} />
      </div>
    </nav>
  );
}

function NavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
      }`}
    >
      <div className="[&>svg]:w-5 [&>svg]:h-5">{icon}</div>
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}

"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { clearAuth, getUserName, isAuthenticated } from "@/lib/auth";
import { useEffect, useState } from "react";
import { LogOut, LayoutDashboard, PackageOpen, ListChecks } from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    setAuthed(isAuthenticated());
    setName(getUserName());
  }, [pathname]);

  const handleLogout = () => {
    clearAuth();
    document.cookie = "token=; path=/; max-age=0";
    router.push("/login");
  };

  const navLink = (href: string, label: string, Icon: React.ElementType) => (
    <Link
      href={href}
      className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
        pathname === href
          ? "text-[#00D2FF]"
          : "text-[#94A3B8] hover:text-[#00D2FF]"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0F1C]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00D2FF]">
            <span className="text-sm font-bold text-[#0A0F1C]">FC</span>
          </div>
          <span className="text-lg font-bold text-white">FirstClub</span>
        </Link>

        <nav className="flex items-center gap-6">
          {navLink("/plans", "Plans", ListChecks)}
          {authed && navLink("/dashboard", "Dashboard", LayoutDashboard)}
          {authed && navLink("/subscribe", "Subscribe", PackageOpen)}
        </nav>

        <div className="flex items-center gap-3">
          {authed ? (
            <>
              <span className="hidden text-sm text-[#94A3B8] sm:block">
                Hi, <span className="font-medium text-white">{name}</span>
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="gap-1.5 text-[#94A3B8] hover:text-white hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#94A3B8] hover:text-white hover:bg-white/10"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="sm"
                  className="bg-[#00D2FF] text-[#0A0F1C] font-semibold hover:bg-[#00D2FF]/90"
                >
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

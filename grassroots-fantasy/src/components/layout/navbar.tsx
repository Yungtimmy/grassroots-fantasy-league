"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "./auth-provider";
import { navItems, isActive } from "./nav-items";
import { CometMark } from "@/components/brand/comet-mark";

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleLogout() {
    setOpen(false);
    logout();
    window.location.href = "/";
  }

  const drawerItems = user
    ? [...navItems, { href: "/dashboard/profile", label: "Profile", short: "Profile", icon: User }]
    : navItems;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-plum text-white shadow-sm"
          >
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block h-[2px] w-[16px] rounded-full bg-white" />
              <span className="block h-[2px] w-[16px] rounded-full bg-white" />
              <span className="block h-[2px] w-[16px] rounded-full bg-white" />
            </span>
          </button>

          <Link href={user ? "/dashboard" : "/"} className="min-w-0 leading-[1.05]">
            <span className="block font-display text-[15px] font-extrabold tracking-tight text-[#111] sm:text-lg">
              Grassroots
            </span>
            <span className="block font-display text-[15px] font-extrabold tracking-tight text-[#111] sm:text-lg">
              Fantasy League
            </span>
          </Link>

          <div className="flex-1" />

          <Link
            href={user ? "/dashboard" : "/"}
            aria-label="Grassroots Fantasy League"
            className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-plum"
          >
            <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
          </Link>
        </div>

        {user && (
          <nav className="hidden border-t border-black/5 bg-white md:block">
            <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-semibold transition-colors",
                      active ? "text-plum" : "text-[#111]/55 hover:text-[#111]"
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 bottom-0 h-[3px] rounded-t-full",
                        active ? "bg-brand-400" : "bg-transparent"
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {open && (
        <div className="fixed inset-0 z-[70]">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[min(100%,320px)] flex-col bg-[#111] text-white shadow-2xl animate-fade-in">
            <div className="flex h-[72px] items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-plum">
                  <CometMark className="h-6 w-8" />
                </span>
                <span className="font-display text-sm font-extrabold leading-tight">
                  Grassroots
                  <br />
                  Fantasy League
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
              {drawerItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold",
                      active ? "bg-brand-400 text-[#111]" : "text-white/80 hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
              {!user && (
                <>
                  <Link
                    href="/auth/login"
                    className="mt-2 flex items-center justify-center rounded-full border border-white px-4 py-3 text-sm font-semibold"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="flex items-center justify-center rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#111]"
                  >
                    Register now
                  </Link>
                </>
              )}
            </nav>

            {user && (
              <div className="border-t border-white/10 p-4">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-white/50">{user.email}</p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-3 flex w-full items-center gap-2 rounded-full px-3 py-2.5 text-sm font-semibold text-red-300 hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

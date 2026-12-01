"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CometMark } from "@/components/brand/comet-mark";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/teblad", icon: "📊" },
  { label: "Leagues", href: "/teblad/leagues", icon: "🏆" },
  { label: "Universities", href: "/teblad/universities", icon: "🏫" },
  { label: "Seasons", href: "/teblad/seasons", icon: "📅" },
  { label: "Clubs", href: "/teblad/clubs", icon: "🛡️" },
  { label: "Players", href: "/teblad/players", icon: "⚽" },
  { label: "Gameweeks", href: "/teblad/gameweeks", icon: "📆" },
  { label: "Fixtures", href: "/teblad/matches", icon: "🏟️" },
  { label: "Scoring", href: "/teblad/scoring", icon: "🎯" },
  { label: "Payments", href: "/teblad/payments", icon: "💰" },
  { label: "Users", href: "/teblad/users", icon: "👥" },
  { label: "GW Stats", href: "/teblad/gameweek-stats", icon: "📈" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checking, setChecking] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((res) => res.json())
      .then((data) => setUnlocked(Boolean(data.unlocked)))
      .catch(() => setUnlocked(false))
      .finally(() => setChecking(false));
  }, []);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        setUnlocked(true);
        setPassword("");
      } else {
        setError(data.error || "Wrong password");
      }
    } catch {
      setError("Could not unlock admin");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLock() {
    await fetch("/api/admin/lock", { method: "POST" });
    setUnlocked(false);
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-plum border-t-transparent" />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm rounded-[24px] bg-[#111] p-8 text-white"
        >
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-plum">
              <CometMark className="h-6 w-8" />
            </div>
            <h1 className="text-xl font-bold">Admin</h1>
            <p className="mt-1 text-sm text-white/60">Enter the admin password. No account needed.</p>
          </div>
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
          />
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
          <Button type="submit" className="mt-5 w-full" loading={submitting}>
            Unlock
          </Button>
          <p className="mt-4 text-center text-xs text-white/50">
            <Link href="/" className="hover:text-white">
              Back to site
            </Link>
          </p>
        </form>
      </div>
    );
  }

  const nav = (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/teblad" ? pathname === "/teblad" : (pathname ?? "").startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors",
              isActive ? "bg-brand-400 text-[#111]" : "text-white/75 hover:bg-white/10 hover:text-white"
            )}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111]">
      <header className="sticky top-0 z-40 bg-white">
        <div className="flex h-[72px] items-center gap-3 px-4">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-plum text-white lg:hidden"
          >
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block h-[2px] w-4 rounded-full bg-white" />
              <span className="block h-[2px] w-4 rounded-full bg-white" />
              <span className="block h-[2px] w-4 rounded-full bg-white" />
            </span>
          </button>
          <Link href="/teblad" className="leading-[1.05]">
            <span className="block font-display text-[15px] font-extrabold">Grassroots</span>
            <span className="block font-display text-[15px] font-extrabold">Fantasy League</span>
          </Link>
          <div className="flex-1" />
          <Link href="/" className="hidden text-sm font-semibold text-plum sm:inline">
            View site
          </Link>
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-plum">
            <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
          </span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 shrink-0 flex-col bg-[#111] text-white lg:flex">
          <div className="px-5 pb-2 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Admin</p>
          </div>
          {nav}
          <div className="border-t border-white/10 p-4">
            <button
              type="button"
              onClick={handleLock}
              className="w-full rounded-full px-3 py-2 text-left text-sm font-semibold text-red-300 hover:bg-white/10"
            >
              Lock admin
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 flex w-[min(100%,320px)] flex-col bg-[#111] text-white">
              <div className="flex h-[72px] items-center justify-between px-4">
                <span className="font-display text-sm font-extrabold leading-tight">
                  Grassroots
                  <br />
                  Fantasy League
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {nav}
              <div className="border-t border-white/10 p-4">
                <button
                  type="button"
                  onClick={handleLock}
                  className="w-full rounded-full px-3 py-2 text-left text-sm font-semibold text-red-300 hover:bg-white/10"
                >
                  Lock admin
                </button>
                <Link href="/" className="mt-2 block px-3 text-sm text-white/70" onClick={() => setSidebarOpen(false)}>
                  View site
                </Link>
              </div>
            </aside>
          </div>
        )}

        <main className="min-w-0 flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

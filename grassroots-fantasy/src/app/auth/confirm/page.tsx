"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

function ConfirmInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/auth/register";
  const [error, setError] = useState("");

  useEffect(() => {
    const handleAuth = async () => {
      const hash = window.location.hash;

      if (hash && hash.includes("access_token")) {
        const params = new URLSearchParams(hash.substring(1));
        const accessToken = params.get("access_token");
        const refreshToken = params.get("refresh_token");

        if (accessToken && refreshToken) {
          const { error } = await supabaseBrowser.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            setError(error.message);
            return;
          }

          window.history.replaceState({}, document.title, window.location.pathname);
          await checkUserAndRedirect();
          return;
        }
      }

      const { data: { session } } = await supabaseBrowser.auth.getSession();
      if (session) {
        await checkUserAndRedirect();
      } else {
        setError("No session found. Please try signing in again.");
      }
    };

    const checkUserAndRedirect = async () => {
      try {
        const { data: { session } } = await supabaseBrowser.auth.getSession();
        const email = session?.user?.email;
        const accessToken = session?.access_token;
        if (!email || !accessToken) {
          setError("No verified Google session found. Please try signing in again.");
          return;
        }

        const res = await fetch("/api/auth/claim", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ email, accessToken }),
        });
        const data = await res.json();
        if (data.success) {
          router.replace("/dashboard");
        } else if (res.status === 404) {
          router.replace("/auth/register");
        } else {
          setError(data.error || "Authentication failed. Please try signing in again.");
        }
      } catch {
        setError("Something went wrong. Please try signing in again.");
      }
    };

    handleAuth();
  }, [router, next]);

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
            <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-[#111] mb-2">Authentication Failed</h2>
          <p className="text-sm text-[#111]/60 mb-4">{error}</p>
          <a
            href="/oauth/consent"
            className="inline-flex items-center justify-center rounded-full bg-brand-400 px-4 py-2 text-sm font-medium text-[#111] hover:bg-brand-300"
          >
            Try Again
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
        <p className="text-sm text-[#111]/60">Completing sign in...</p>
      </div>
    </div>
  );
}

export default function AuthConfirmPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
          <p className="text-sm text-[#111]/60">Loading...</p>
        </div>
      </div>
    }>
      <ConfirmInner />
    </Suspense>
  );
}

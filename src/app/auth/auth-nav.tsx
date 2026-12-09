
"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import SignOutButton from "@/app/auth/signout-button";

const ArrowIcon = () => (
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function AuthNav() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    supabase.auth.getUser().then(({ data, error }) => {
      if (!error) {
        setUser(data.user);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-white">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button
        aria-label="Toggle theme"
        className="hidden rounded-full p-3 text-xl hover:bg-white/10 sm:block"
      >
        ☼
      </button>

      {user ? (
        <>
          <span className="hidden text-sm font-medium text-white sm:block">
            Welcome, {user.user_metadata?.full_name || user.email}
          </span>
          <SignOutButton />
        </>
      ) : (
        <>
          <a
            href="/signin"
            className="rounded-full border border-white/30 bg-black/20 px-5 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/10"
          >
            Sign In
          </a>

          <a
            href="/signup"
            className="flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-lime-300"
          >
            Get Started <ArrowIcon />
          </a>
        </>
      )}
    </div>
  );
}

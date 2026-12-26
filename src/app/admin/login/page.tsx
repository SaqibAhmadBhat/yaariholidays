"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertTriangle } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const supabaseReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase Authentication is not yet configured in environment variables."
      );
      return;
    }

    setLoading(true);
    const { error: signInErr } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (signInErr) {
      setError(signInErr.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="editorial-container py-16 max-w-md">
      <div className="rounded-2xl border border-hairline bg-snow-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="h-10 w-10 rounded-full bg-warm-ivory border border-hairline flex items-center justify-center">
            <Lock className="h-5 w-5 text-kashmir-blue" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-ink-slate">
            Yaari Holidays Staff CRM
          </h1>
          <p className="text-sm text-muted-slate">
            Sign in with your assigned Supabase staff account (Owner, Sales Manager, Staff, or Content Editor).
          </p>
        </div>

        {!supabaseReady && (
          <div className="rounded-xl border border-logo-crimson/35 bg-logo-crimson/10 p-4 text-xs text-ink-slate space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-logo-crimson" aria-hidden="true" />
              Supabase Configuration Required
            </p>
            <p>
              Set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and <code>SUPABASE_SERVICE_ROLE_KEY</code> in your environment, run the SQL migrations in <code>supabase/migrations/</code>, and create staff accounts in Supabase Auth.
            </p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold text-ink-slate mb-1">
              Staff Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@yaariholidays.in"
              className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink-slate mb-1">
              Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-hairline bg-warm-ivory/50 px-3.5 py-2.5 text-sm"
            />
          </label>

          {error && <p className="text-xs text-logo-crimson">{error}</p>}

          <button
            type="submit"
            disabled={loading || !supabaseReady}
            className="w-full rounded-full bg-royal-navy px-5 py-3 text-sm font-semibold text-snow-white hover:bg-kashmir-blue disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}

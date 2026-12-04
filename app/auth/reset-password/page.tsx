"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const sb = createClient();

      // FORGOT PASSWORD
      if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/reset-password`,
        });
        if (error) {
          setMessage(error.message);
        } else {
          setMessage("Password reset link sent! Check your email.");
        }
        return;
      }

      const { error } =
        mode === "login"
          ? await sb.auth.signInWithPassword({ email, password })
          : await sb.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
              },
            });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (mode === "signup") {
        setMessage("Account created. Check your email for confirmation if required.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setMessage("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex bg-white">
      {/* LEFT - POSTER */}
      <div className="hidden lg:flex w-[55%] bg-gradient-to-br from-[#0B0F5C] via-[#1A1FA8] to-[#6D28D9] text-white flex-col justify-between p-10 relative overflow-hidden">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center text-xl font-bold text-[#1A1FA8]">E</div>
            <span className="font-bold text-lg">Education CRM</span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.1] mt-16">
            AI Tools, Tutorials<br />& Tuition
          </h1>
          <p className="mt-4 text-lg text-white/90">1st to 12th Std Admissions</p>
          <p className="mt-2 text-sm text-white/70">Education Growth | Manage Leads. Grow Admissions.</p>

          <div className="mt-8 flex gap-3">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">New Leads 124</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">Follow-ups 38</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">Admissions 27</span>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-5">
          <p className="text-sm text-white/80">⭐ Trusted by 500+ Institutes</p>
          <p className="text-xs text-white/60 mt-1">Smart CRM for Coaching, Schools & Tuition Centres</p>
        </div>
      </div>

      {/* RIGHT - LOGIN FORM */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold mb-2">
            {mode === "login" ? "CRM sign in" : mode === "signup" ? "Create CRM account" : "Forgot Password?"}
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            {mode === "forgot" ? "Enter your email, we will send reset link." : "AI Tools, Tutorials & Tuition - 1st to 12th Std"}
          </p>

          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-medium">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                placeholder="you@school.com"
              />
            </label>

            {mode !== "forgot" && (
              <label className="block text-sm font-medium">
                Password
                <input
                  type="password"
                  minLength={6}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-600"
                  placeholder="••••••••"
                />
              </label>
            )}

            {mode === "login" && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => { setMode("forgot"); setMessage(""); }}
                  className="text-sm text-indigo-600 font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg disabled:opacity-60"
              disabled={busy}
            >
              {busy ? "Please wait..." : mode === "login" ? "Sign in" : mode === "signup" ? "Sign up" : "Send Reset Link"}
            </button>
          </form>

          {message && (
            <p role="status" className="mt-4 text-sm bg-indigo-50 text-indigo-800 p-3 rounded-lg">
              {message}
            </p>
          )}

          <div className="flex justify-between mt-5">
            <button
              className="text-sm text-indigo-600 hover:underline"
              onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}
            >
              {mode === "login" ? "Create an account" : "Already registered? Sign in"}
            </button>
            {mode === "forgot" && (
              <button className="text-sm text-gray-600 hover:underline" onClick={() => setMode("login")}>
                Back to Login
              </button>
            )}
          </div>

          <p className="mt-5">
            <Link href="/" className="text-sm text-gray-500 hover:underline">← Home</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

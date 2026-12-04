"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const sb = createClient();
      
      // 10 sec timeout - atakega nahi
      const timeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Connection timeout. Supabase URL / Key Vercel me check karo.")), 10000)
      );

      const authPromise = mode === "login"
        ? sb.auth.signInWithPassword({ email, password })
        : sb.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          });

      const { error } = await Promise.race([authPromise, timeout]) as any;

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
    } catch (err: any) {
      setMessage(err.message || "Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function forgotPassword() {
    if (!email) {
      setMessage("Pehle Email box me apna email likho, phir Forgot Password dabao.");
      return;
    }
    setBusy(true);
    try {
      const sb = createClient();
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) setMessage(error.message);
      else setMessage("Password reset link tumhare email pe bhej diya hai. Inbox / Spam check karo.");
    } catch {
      setMessage("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex bg-white">
      <div className="hidden lg:flex w-[55%] bg-gradient-to-br from-[#0B0F5C] via-[#1A1FA8] to-[#6D28D9] text-white flex-col justify-between p-10">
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
        </div>
        <div className="bg-white/10 rounded-2xl p-5">
          <p className="text-sm">⭐ Trusted by 500+ Institutes</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold mb-2">{mode === "login" ? "CRM sign in" : "Create CRM account"}</h1>
          <p className="text-sm text-gray-500 mb-6">AI Tools, Tutorials & Tuition - 1st to 12th Std</p>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-medium">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2.5" placeholder="you@school.com" />
            </label>
            <label className="block text-sm font-medium">
              Password
              <input type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2.5" placeholder="••••••••" />
            </label>
            <button className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg" disabled={busy}>
              {busy ? "Please wait..." : mode === "login" ? "Sign in" : "Sign up"}
            </button>
          </form>
          {message && <p className="mt-4 text-sm bg-indigo-50 p-3 rounded-lg">{message}</p>}
          <div className="flex justify-between mt-5">
            <button className="text-sm text-indigo-600 hover:underline" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}>
              {mode === "login" ? "Create an account" : "Already registered? Sign in"}
            </button>
            {mode === "login" && (
              <button className="text-sm text-indigo-600 hover:underline" onClick={forgotPassword}>
                Forgot Password?
              </button>
            )}
          </div>
          <p className="mt-5"><Link href="/" className="text-sm text-gray-500">← Home</Link></p>
        </div>
      </div>
    </main>
  );
}

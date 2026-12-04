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
      const timeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Connection timeout. Supabase URL / Key Vercel me check karo.")), 10000)
      );
      const authPromise = mode === "login"
        ? sb.auth.signInWithPassword({ email, password })
        : sb.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
          });
      const { error } = await Promise.race([authPromise, timeout]) as any;
      if (error) { setMessage(error.message); return; }
      if (mode === "signup") {
        setMessage("Account created. Check your email for confirmation if required.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      setMessage(err.message || "Unable to connect. Please try again.");
    } finally { setBusy(false); }
  }

  async function forgotPassword() {
    if (!email) { setMessage("Pehle Email box me apna email likho, phir Forgot Password dabao."); return; }
    setBusy(true);
    try {
      const sb = createClient();
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) setMessage(error.message);
      else setMessage("Password reset link tumhare email pe bhej diya hai. Inbox / Spam check karo.");
    } catch { setMessage("Unable to connect. Please try again."); }
    finally { setBusy(false); }
  }

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      {/* LEFT - POSTER */}
      <div className="hidden lg:flex w-[55%] bg-gradient-to-br from-[#0B0F5C] via-[#6D28D9] to-[#EC4899] text-white flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-yellow-400/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>
        <div className="relative">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-xl font-black text-white shadow-lg">E</div>
            <span className="font-bold text-lg">Education CRM</span>
            <span className="bg-yellow-400 text-black text-[11px] font-bold px-2 py-1 rounded-full ml-2">NEW ✨</span>
          </div>
          <h1 className="text-5xl font-extrabold leading-[1.1] mt-16">
            AI Tools, Tutorials<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">& Tuition</span>
          </h1>
          <p className="mt-4 text-lg text-white/90 bg-white/10 inline-block px-4 py-2 rounded-full">1st to 12th Std Admissions 🎓</p>
          <p className="mt-4 text-sm text-white/80">Education Growth | Manage Leads. Grow Admissions.</p>
          <div className="flex gap-3 mt-8">
            <span className="bg-white text-purple-700 text-xs font-bold px-3 py-2 rounded-full">📚 AI Tools</span>
            <span className="bg-pink-500 text-white text-xs font-bold px-3 py-2 rounded-full">🚀 Admissions</span>
            <span className="bg-emerald-400 text-black text-xs font-bold px-3 py-2 rounded-full">✅ Leads</span>
          </div>
        </div>
        <div className="relative bg-white/15 backdrop-blur rounded-2xl p-5 border border-white/20">
          <p className="text-sm font-semibold">⭐ Trusted by 500+ Institutes</p>
          <p className="text-xs text-white/70 mt-1">Join thousands of teachers growing with us</p>
        </div>
      </div>

      {/* RIGHT - LOGIN */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-[28px] shadow-2xl shadow-purple-200 p-7 sm:p-8 border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-4 lg:hidden">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-black">E</div>
            <span className="font-bold text-indigo-900">Education CRM</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900">{mode === "login" ? "CRM sign in 👋" : "Create CRM account 🎉"}</h1>
          <p className="text-sm text-gray-500 mb-6 mt-1">AI Tools, Tutorials & Tuition - <span className="text-purple-600 font-semibold">1st to 12th Std</span></p>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-bold text-gray-700">
              📧 Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border-2 border-purple-100 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none rounded-xl px-3 py-3 bg-purple-50/50" placeholder="you@school.com" />
            </label>
            <label className="block text-sm font-bold text-gray-700">
              🔒 Password
              <input type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border-2 border-purple-100 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none rounded-xl px-3 py-3 bg-purple-50/50" placeholder="••••••••" />
            </label>
            <button className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:from-indigo-700 hover:to-pink-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-300 active:scale-[0.98] transition" disabled={busy}>
              {busy ? "Please wait... ⏳" : mode === "login" ? "Sign in →" : "Sign up →"}
            </button>
          </form>
          {message && <p className="mt-4 text-sm bg-gradient-to-r from-amber-50 to-pink-50 border border-amber-200 text-gray-700 p-3 rounded-xl">{message}</p>}
          <div className="flex justify-between mt-5">
            <button className="text-sm font-bold text-purple-600 hover:underline" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}>
              {mode === "login" ? "Create an account" : "Already registered? Sign in"}
            </button>
            {mode === "login" && (
              <button className="text-sm font-bold text-pink-600 hover:underline" onClick={forgotPassword}>
                Forgot Password?
              </button>
            )}
          </div>
          <p className="mt-6 text-center"><Link href="/" className="text-sm font-semibold text-gray-500 bg-gray-100 px-4 py-2 rounded-full">← Back to Home</Link></p>
        </div>
      </div>
    </main>
  );
}

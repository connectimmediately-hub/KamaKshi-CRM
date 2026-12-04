"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const sb = createClient();
    const { error } = await sb.auth.resetPasswordForEmail(email, {
      redirectTo: `https://kama-kshi-crm-km80.vercel.app/auth/reset-password`,
    });
    if (error) setMessage(error.message);
    else setMessage("Reset link sent! Check your email.");
    setBusy(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">
        <h1 className="text-2xl font-bold">Forgot Password?</h1>
        <p className="text-sm text-gray-500 mt-1 mb-6">Enter your email, we will send reset link.</p>
        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2.5"
            placeholder="you@school.com"
          />
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg" disabled={busy}>
            {busy ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
        {message && <p className="mt-4 text-sm bg-indigo-50 p-3 rounded-lg">{message}</p>}
        <p className="mt-5 text-sm"><Link href="/login" className="text-indigo-600">← Back to Login</Link></p>
      </div>
    </main>
  );
}

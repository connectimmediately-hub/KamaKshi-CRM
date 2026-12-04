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
        setMessage(
          "Account created. Check your email for confirmation if required."
        );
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
    <main className="max-w-md mx-auto mt-20 card">
      <h1 className="text-3xl font-bold mb-5">
        {mode === "login" ? "CRM sign in" : "Create CRM account"}
      </h1>

      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block">
          Password
          <input
            type="password"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {mode === "login" && (
          <p className="text-right -mt-2">
            <Link href="/forgot-password" className="text-sm text-teal-700">
              Forgot password?
            </Link>
          </p>
        )}

        <button className="btn w-full" disabled={busy}>
          {busy
            ? "Please wait..."
            : mode === "login"
              ? "Sign in"
              : "Sign up"}
        </button>
      </form>

      {message && (
        <p role="status" className="mt-4 text-sm">
          {message}
        </p>
      )}

      <button
        className="link mt-5"
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setMessage("");
        }}
      >
        {mode === "login"
          ? "Create an account"
          : "Already registered? Sign in"}
      </button>

      <p className="mt-5">
        <Link href="/" className="link">
          Home
        </Link>
      </p>
    </main>
  );
}

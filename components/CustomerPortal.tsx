"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Thread } from "@/lib/studio";
import Conversation from "./Conversation";
export default function CustomerPortal({
  site,
}: {
  site: { id: string; slug: string; title: string };
}) {
  const sb = createClient();
  const [userId, setUserId] = useState(""),
    [thread, setThread] = useState<Thread | null>(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [signup, setSignup] = useState(false);
  const refresh = useCallback(async () => {
    const {
      data: { user },
      error,
    } = await sb.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError")
      setError(error.message);
    setUserId(user?.id || "");
    if (user) {
      const { data, error } = await sb
        .from("crm_threads")
        .select("*")
        .eq("site_id", site.id)
        .eq("customer_id", user.id)
        .maybeSingle();
      if (error) setError(error.message);
      setThread(data as Thread | null);
    }
    setLoading(false);
  }, [sb, site.id]);
  useEffect(() => {
    void refresh();
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange(() => {
      setTimeout(() => void refresh(), 0);
    });
    return () => subscription.unsubscribe();
  }, [sb, refresh]);
  return (
    <main className="portal-shell">
      <Link href={`/sites/${site.slug}`} className="studio-text">
        ← {site.title}
      </Link>
      <header className="portal-heading">
        <div className="eyebrow">CUSTOMER SPACE</div>
        <h1>
          Good conversations
          <br />
          start here.
        </h1>
        <p>
          Chat privately with the website team and find your meeting
          invitations.
        </p>
      </header>
      {error && (
        <p className="studio-error" role="status">
          {error}
        </p>
      )}
      {loading ? (
        <p>Loading…</p>
      ) : !userId ? (
        <form
          className="portal-auth"
          onSubmit={async (e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            setBusy(true);
            setError("");
            try {
              const email = String(d.get("email")),
                password = String(d.get("password"));
              const result = signup
                ? await sb.auth.signUp({
                    email,
                    password,
                    options: {
                      emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(`/portal/${site.slug}`)}`,
                    },
                  })
                : await sb.auth.signInWithPassword({ email, password });
              if (result.error) throw result.error;
              if (signup && !result.data.session)
                setError(
                  "Check your email to confirm your account, then return here to sign in.",
                );
              else await refresh();
            } catch (err) {
              setError((err as { message: string }).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h2>
            {signup
              ? "Create a customer account"
              : "Sign in to your customer room"}
          </h2>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength={8}
              required
              autoComplete={signup ? "new-password" : "current-password"}
            />
          </label>
          <button className="studio-primary" disabled={busy}>
            {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
          </button>
          <button
            className="studio-text"
            type="button"
            onClick={() => setSignup(!signup)}
          >
            {signup
              ? "Already registered? Sign in"
              : "New here? Create an account"}
          </button>
        </form>
      ) : !thread ? (
        <form
          className="portal-auth"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            const d = new FormData(e.currentTarget);
            try {
              const { error } = await sb
                .from("crm_threads")
                .insert({
                  site_id: site.id,
                  customer_id: userId,
                  customer_name: String(d.get("name")).trim(),
                });
              if (error) throw error;
              await refresh();
            } catch (e) {
              setError((e as { message: string }).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h2>Introduce yourself</h2>
          <label>
            Your name
            <input name="name" required maxLength={150} />
          </label>
          <p className="muted">
            This private room is for adults. Your name and messages will be
            shared with the website owner.
          </p>
          <button className="studio-primary" disabled={busy}>
            Open conversation ↗
          </button>
        </form>
      ) : (
        <Conversation thread={thread} userId={userId} />
      )}
      {userId && (
        <button
          className="studio-text"
          onClick={async () => {
            await sb.auth.signOut();
            setThread(null);
            setUserId("");
          }}
        >
          Sign out
        </button>
      )}
    </main>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function LeadPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMessage("");

    if (!email.trim() && !whatsapp.trim()) {
      setMessage("Please provide your email or WhatsApp number.");
      return;
    }

    setBusy(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          consent,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit");
      }

      setMessage(
        "Thank you! Your request about the ₹156 games offer has been received."
      );
      setName("");
      setEmail("");
      setWhatsapp("");
      setConsent(false);
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Please try again later."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="max-w-lg mx-auto mt-14 p-5">
      <Link className="link" href="/">
        ← KamaKshiCRM
      </Link>

      <div className="card mt-5">
        <h1 className="text-3xl font-bold mb-3">
          Try 4 Games Free
        </h1>

        <p className="text-lg font-semibold text-teal-700 mb-3">
          Unlock additional games for ₹156 — one-time payment.
        </p>

        <p className="text-slate-600 mb-5">
          Enjoy online games with family and friends. Try four
          games without payment, then choose whether to unlock
          more.
        </p>

        <a
          className="btn inline-block mb-6"
          href="https://scanner-access-games-7401b8.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Play 4 Free Games
        </a>

        <h2 className="text-xl font-bold mb-3">
          Request games details
        </h2>

        <p className="text-sm text-slate-600 mb-5">
          This enquiry form is for adults aged 18 or older.
          Please provide your own contact details, not a
          child’s. You can try the free games without
          completing this form.
        </p>

        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            Your name *
            <input
              required
              maxLength={150}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="block">
            Your email
            <input
              type="email"
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="block">
            Your WhatsApp number
            <input
              type="tel"
              maxLength={25}
              autoComplete="tel"
              placeholder="+91 followed by your number"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
          </label>

          <p className="text-sm text-slate-600">
            Provide an email address or WhatsApp number so
            we can respond.
          </p>

          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
          </div>

          <label className="flex gap-2 items-start text-sm">
            <input
              required
              type="checkbox"
              className="!w-auto mt-1"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              I am 18 or older and agree to receive
              information and promotional follow-ups about
              the ₹156 games offer using the contact details
              I provide. I can withdraw consent at any time.
            </span>
          </label>

          <button
            type="submit"
            className="btn w-full"
            disabled={busy || !consent}
          >
            {busy ? "Submitting..." : "Request Games Details"}
          </button>
        </form>

        {message && (
          <p role="status" className="mt-4">
            {message}
          </p>
        )}

        <p className="text-xs text-slate-500 mt-4">
          We use your details to respond to your enquiry and
          follow up about this offer. Do not submit a child’s
          personal information. To withdraw consent or request
          deletion, reply to our follow-up message.
        </p>
      </div>
    </main>
  );
}

"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
type Lead = {
  id: string;
  name: string;
  email: string | null;
  whatsapp: string | null;
  source: string | null;
  status: string;
  consent_status: string;
  notes: string | null;
  created_at: string;
};
const statuses = ["New", "Contacted", "Qualified", "Won", "Lost"];
export default function Dashboard({ email }: { email: string }) {
  const sb = createClient();
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]),
    [query, setQuery] = useState(""),
    [name, setName] = useState(""),
    [leadEmail, setLeadEmail] = useState(""),
    [whatsapp, setWhatsapp] = useState(""),
    [notes, setNotes] = useState(""),
    [consent, setConsent] = useState(false),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true),
    [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    const { data, error } = await sb
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setLeads((data || []) as Lead[]);
    setLoading(false);
  }, [sb]);
  useEffect(() => {
    void load();
  }, [load]);
  async function add(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const {
      data: { user },
    } = await sb.auth.getUser();
    if (!user) {
      router.push("/login");
      return;
    }
    const { error } = await sb
      .from("leads")
      .insert({
        owner_id: user.id,
        name: name.trim(),
        email: leadEmail.trim() || null,
        whatsapp: whatsapp.trim() || null,
        notes: notes.trim() || null,
        source: "Manual",
        status: "New",
        consent_status: consent ? "Opted in" : "Unknown",
      });
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setName("");
    setLeadEmail("");
    setWhatsapp("");
    setNotes("");
    setConsent(false);
    await load();
  }
  async function update(id: string, status: string) {
    const { error } = await sb.from("leads").update({ status }).eq("id", id);
    if (error) setError(error.message);
    else await load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this lead?")) return;
    const { error } = await sb.from("leads").delete().eq("id", id);
    if (error) setError(error.message);
    else await load();
  }
  async function logout() {
    await sb.auth.signOut();
    router.push("/login");
    router.refresh();
  }
  const filtered = leads.filter((l) =>
    [l.name, l.email, l.whatsapp, l.status].some((v) =>
      (v || "").toLowerCase().includes(query.toLowerCase()),
    ),
  );
  const counts = (s: string) => leads.filter((l) => l.status === s).length;
  return (
    <main className="max-w-7xl mx-auto p-5 md:p-8 space-y-6">
      <header className="flex flex-wrap gap-3 justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-teal-800">KamaKshiCRM</h1>
          <p className="text-slate-500 text-sm">Signed in as {email}</p>
        </div>
        <div className="flex gap-4">
          <Link className="link" href="/studio">
            Website Studio
          </Link>
          <Link className="link" href="/lead">
            Public lead form
          </Link>
          <button className="link" onClick={logout}>
            Log out
          </button>
        </div>
      </header>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          ["Total leads", leads.length],
          ["New", counts("New")],
          ["Qualified", counts("Qualified")],
          ["Won", counts("Won")],
        ].map(([title, value]) => (
          <div className="card" key={title}>
            <p className="text-slate-500">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </section>
      {error && (
        <p role="alert" className="p-3 bg-red-50 text-red-700 rounded">
          {error}
        </p>
      )}
      <section className="grid lg:grid-cols-3 gap-5">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Add lead</h2>
          <form className="space-y-3" onSubmit={add}>
            <label className="block">
              Name *
              <input
                required
                maxLength={150}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="block">
              Email
              <input
                type="email"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
              />
            </label>
            <label className="block">
              WhatsApp number
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+919876543210"
              />
            </label>
            <label className="block">
              Notes
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
            <label className="flex gap-2 items-start text-sm">
              <input
                className="!w-auto mt-1"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              Contact explicitly opted in to marketing
            </label>
            <button className="btn w-full" disabled={saving}>
              {saving ? "Saving..." : "Save lead"}
            </button>
          </form>
        </div>
        <div className="card lg:col-span-2 overflow-x-auto">
          <div className="flex justify-between gap-3 items-center mb-4">
            <h2 className="text-xl font-semibold">Leads</h2>
            <input
              className="!w-52"
              aria-label="Search leads"
              placeholder="Search leads"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-slate-500">No leads found.</p>
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Contact</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id} className="border-b align-top">
                    <td className="p-2">
                      <strong>{l.name}</strong>
                      <div>{l.email || "—"}</div>
                      <div>{l.whatsapp || "—"}</div>
                      <small className="text-slate-500">
                        {l.source} · {l.consent_status}
                      </small>
                    </td>
                    <td className="p-2">
                      <select
                        aria-label={`Status for ${l.name}`}
                        value={l.status}
                        onChange={(e) => update(l.id, e.target.value)}
                      >
                        {statuses.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2">
                      <div className="flex flex-col gap-2">
                        {l.consent_status === "Opted in" && l.whatsapp && (
                          <a
                            className="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={`https://wa.me/${l.whatsapp.replace(/\D/g, "")}`}
                          >
                            WhatsApp
                          </a>
                        )}
                        {l.consent_status === "Opted in" && l.email && (
                          <a
                            className="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(l.email)}`}
                          >
                            Email
                          </a>
                        )}
                        <button
                          className="text-red-700 text-left underline"
                          onClick={() => remove(l.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  );
}

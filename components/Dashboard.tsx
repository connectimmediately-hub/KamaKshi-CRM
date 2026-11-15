"use client";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkMessage, setBulkMessage] = useState("");
  const [manualCopy, setManualCopy] = useState("");
  const [consentFilter, setConsentFilter] = useState("all");
  const selectAllRef = useRef<HTMLInputElement>(null);
  const copyRef = useRef<HTMLTextAreaElement>(null);
  const copyAttempt = useRef(0);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const rows: Lead[] = [];
      const batchSize = 500;
      for (let start = 0; ; start += batchSize) {
        const { data, error } = await sb
          .from("leads")
          .select("*")
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .range(start, start + batchSize - 1);
        if (error) throw error;
        rows.push(...((data || []) as Lead[]));
        if (!data || data.length < batchSize) break;
      }
      // A concurrent insert may shift pages; keep each lead once.
      const unique = Array.from(
        new Map(rows.map((row) => [row.id, row])).values(),
      );
      setLeads(unique);
      setSelectedIds(
        (previous) =>
          new Set(
            [...previous].filter((id) => unique.some((row) => row.id === id)),
          ),
      );
      setError("");
    } catch (err) {
      setError(
        (err as { message?: string }).message || "Unable to load leads.",
      );
    } finally {
      setLoading(false);
    }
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
    const { error } = await sb.from("leads").insert({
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
  const filtered = leads.filter(
    (lead) =>
      (consentFilter === "all" || lead.consent_status === "Opted in") &&
      [lead.name, lead.email, lead.whatsapp, lead.status].some((value) =>
        (value || "").toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );
  const selected = leads.filter((lead) => selectedIds.has(lead.id));
  const emails = Array.from(
    new Set(
      selected
        .map((lead) => (lead.email || "").trim().toLowerCase())
        .filter(Boolean),
    ),
  );
  const phoneMap = new Map<string, string>();
  selected.forEach((lead) => {
    const raw = (lead.whatsapp || "").trim();
    const digits = raw.replace(/\D/g, "");
    if (digits && (!phoneMap.has(digits) || raw.startsWith("+"))) {
      phoneMap.set(digits, raw.startsWith("+") ? `+${digits}` : digits);
    }
  });
  const phones = Array.from(phoneMap.values());
  const selectedVisible = filtered.filter((lead) =>
    selectedIds.has(lead.id),
  ).length;
  const allVisibleSelected =
    filtered.length > 0 && selectedVisible === filtered.length;
  useEffect(() => {
    if (selectAllRef.current)
      selectAllRef.current.indeterminate =
        selectedVisible > 0 && !allVisibleSelected;
  }, [selectedVisible, allVisibleSelected, filtered.length]);
  useEffect(() => {
    if (manualCopy) {
      copyRef.current?.focus();
      copyRef.current?.select();
    }
  }, [manualCopy]);
  function resetCopy() {
    copyAttempt.current += 1;
    setBulkMessage("");
    setManualCopy("");
  }
  function choose(rows: Lead[]) {
    resetCopy();
    setSelectedIds(new Set(rows.map((lead) => lead.id)));
  }
  function toggleLead(id: string) {
    resetCopy();
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function toggleVisible() {
    resetCopy();
    setSelectedIds((previous) => {
      const next = new Set(previous);
      filtered.forEach((lead) => {
        if (allVisibleSelected) next.delete(lead.id);
        else next.add(lead.id);
      });
      return next;
    });
  }
  async function copyContacts(values: string[], label: string) {
    const attempt = ++copyAttempt.current;
    const text = values.join("\n");
    setManualCopy("");
    setBulkMessage("");
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (attempt === copyAttempt.current)
        setBulkMessage(`Copied ${values.length} unique ${label}.`);
    } catch {
      if (attempt === copyAttempt.current) {
        setManualCopy(text);
        setBulkMessage(
          "Automatic copying was blocked. Select the text below and press Ctrl+C (or Command+C).",
        );
      }
    }
  }
  function exportCsv() {
    const cell = (value: string | null) => {
      let text = value || "";
      // Prevent spreadsheet applications from treating contact data as formulas.
      if (/^[\s]*[=+@-]/.test(text) || /^[\t\r\n]/.test(text))
        text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const rows = [
      [
        "Name",
        "Email",
        "WhatsApp",
        "Status",
        "Consent",
        "Source",
        "Notes",
        "Created at",
      ],
      ...selected.map((lead) => [
        lead.name,
        lead.email,
        lead.whatsapp,
        lead.status,
        lead.consent_status,
        lead.source,
        lead.notes,
        lead.created_at,
      ]),
    ];
    const csv =
      "\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `KamaKshiCRM-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBulkMessage(`CSV download started for ${selected.length} leads.`);
    setManualCopy("");
  }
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
              onChange={(e) => {
                resetCopy();
                setQuery(e.target.value);
              }}
            />
          </div>
          <section
            className="mb-5 rounded-lg border border-teal-100 bg-teal-50 p-4 space-y-3"
            aria-label="Lead selection and export"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong className="text-sm text-teal-900">
                {selected.length} selected · {emails.length} unique emails ·{" "}
                {phones.length} unique numbers
              </strong>
              <button
                type="button"
                className="link text-sm"
                disabled={loading}
                onClick={() => void load()}
              >
                Refresh leads
              </button>
            </div>
            <label className="block text-xs text-slate-600">
              Show contacts
              <select
                className="mt-1"
                value={consentFilter}
                onChange={(e) => {
                  resetCopy();
                  setConsentFilter(e.target.value);
                }}
              >
                <option value="all">All consent statuses</option>
                <option value="opted">Opted in only</option>
              </select>
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="border rounded px-3 py-2 bg-white text-xs"
                disabled={loading || !filtered.length}
                onClick={() => choose(filtered)}
              >
                Select all matching leads ({filtered.length})
              </button>
              <button
                type="button"
                className="border rounded px-3 py-2 bg-white text-xs"
                disabled={loading || !filtered.some((l) => l.email?.trim())}
                onClick={() => choose(filtered.filter((l) => l.email?.trim()))}
              >
                Select with email
              </button>
              <button
                type="button"
                className="border rounded px-3 py-2 bg-white text-xs"
                disabled={
                  loading ||
                  !filtered.some((l) => /[0-9]/.test(l.whatsapp || ""))
                }
                onClick={() =>
                  choose(filtered.filter((l) => /[0-9]/.test(l.whatsapp || "")))
                }
              >
                Select with phone
              </button>
              <button
                type="button"
                className="border rounded px-3 py-2 bg-white text-xs"
                disabled={loading || !selected.length}
                onClick={() => choose([])}
              >
                Clear selection
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn text-xs"
                disabled={loading || !emails.length}
                onClick={() => void copyContacts(emails, "email addresses")}
              >
                Copy emails ({emails.length})
              </button>
              <button
                type="button"
                className="btn text-xs"
                disabled={loading || !phones.length}
                onClick={() => void copyContacts(phones, "contact numbers")}
              >
                Copy numbers ({phones.length})
              </button>
              <button
                type="button"
                className="btn text-xs"
                disabled={loading || !selected.length}
                onClick={exportCsv}
              >
                Export selected CSV
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Selection applies to matching leads, including search and consent
              filters. Previously selected leads stay selected when filters
              change: {selected.length - selectedVisible} currently hidden.
              Clear selection to start again. Copy lists skip blanks and remove
              duplicate contacts; CSV keeps one row per selected lead. Nothing
              is sent automatically.
            </p>
            {bulkMessage && (
              <p role="status" className="text-sm text-teal-900">
                {bulkMessage}
              </p>
            )}
            {manualCopy && (
              <label className="block text-xs">
                Copy these contacts
                <textarea
                  ref={copyRef}
                  className="mt-2 font-mono text-sm"
                  rows={5}
                  readOnly
                  value={manualCopy}
                  onFocus={(e) => e.target.select()}
                />
              </label>
            )}
          </section>
          {loading ? (
            <p>Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-slate-500">No leads found.</p>
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2 w-10">
                    <input
                      ref={selectAllRef}
                      type="checkbox"
                      className="!w-auto"
                      aria-label="Select all matching leads"
                      checked={allVisibleSelected}
                      onChange={toggleVisible}
                    />
                  </th>
                  <th className="p-2">Contact</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr
                    key={l.id}
                    className={`border-b align-top ${selectedIds.has(l.id) ? "bg-teal-50" : ""}`}
                  >
                    <td className="p-2">
                      <input
                        type="checkbox"
                        className="!w-auto"
                        aria-label={`Select ${l.name}`}
                        checked={selectedIds.has(l.id)}
                        onChange={() => toggleLead(l.id)}
                      />
                    </td>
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

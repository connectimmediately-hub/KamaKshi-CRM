"use client";
import { useEffect, useState } from "react";

export default function AllLeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/leads", { credentials: "include" });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Not allowed");
      else setLeads(data.leads || []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <p style={{padding: 20}}>Loading leads... ⏳</p>;
  if (error) return <p style={{padding: 20, color: "red"}}>Error: {error}</p>;

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>All Leads ({leads.length})</h1>
      <a href="/dashboard">← Back to Dashboard</a>
      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        {leads.length === 0 && <p>Abhi koi lead nahi hai.</p>}
        {leads.map((l: any) => (
          <div key={l.id} style={{ background: "white", border: "1px solid #eee", padding: 16, borderRadius: 16 }}>
            <b>{l.full_name}</b> - Score: {l.lead_score} | {l.tier}<br/>
            {l.email} | {l.phone_whatsapp || ""}<br/>
            <span style={{color:"#666"}}>{l.role_or_company || ""} - {l.message || ""}</span><br/>
            <span style={{color:"#7c3aed", fontSize: 13}}>{l.ai_summary || ""}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

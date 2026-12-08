// app/lead/page.tsx
"use client"
import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"

export const dynamic = "force-dynamic"

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co"
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
  return createClient(url, key)
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [email, setEmail] = useState("")

  async function loadLeads() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return
    const supabase = getSupabase()
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
    setLeads(data || [])
  }

  useEffect(() => { loadLeads() }, [])

  async function saveLead() {
    if (!name || !whatsapp) return alert("Name + WhatsApp chahiye")
    const supabase = getSupabase()
    const { error } = await supabase.from("leads").insert([
      { name, whatsapp, email: email || null, source: "New Lead" }
    ])
    if (error) alert(error.message)
    else {
      setShowForm(false)
      setName("")
      setWhatsapp("")
      setEmail("")
      loadLeads()
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/demo"><button>Demo</button></a>
        <a href="/main"><button>Main</button></a>
        <a href="/ai-team"><button>Gemini / AI Team</button></a>
        <button onClick={() => setShowForm(!showForm)}>+ New Lead - Join Now</button>
      </div>

      {showForm && (
        <div style={{ border: "1px solid #ddd", padding: 12, marginTop: 12, borderRadius: 8 }}>
          <h3>New Lead - Join Now</h3>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
          <input placeholder="WhatsApp / Phone - 91968..." value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
          <input placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
          <button onClick={saveLead}>Save Lead</button>
        </div>
      )}

      <h2 style={{ marginTop: 16 }}>All Leads ({leads.length})</h2>

      {leads.map((lead) => (
        <div key={lead.id} style={{ border: "1px solid #eee", padding: 10, marginTop: 8, borderRadius: 8 }}>
          <b>{lead.name}</b>
          <div>📞 WhatsApp: {lead.whatsapp || lead.phone || "No Number"}</div>
          <div>📧 {lead.email || "No Email"}</div>
          <div>{lead.created_at ? new Date(lead.created_at).toLocaleDateString() : ""}</div>
          <button onClick={() => { navigator.clipboard.writeText(lead.whatsapp || lead.phone || ""); alert("Number Copied") }}>
            Copy Number
          </button>
          <a href={`https://wa.me/${lead.whatsapp || lead.phone}`} target="_blank" rel="noreferrer">
            <button style={{ marginLeft: 8 }}>Open WhatsApp</button>
          </a>
        </div>
      ))}
    </div>
  )
}

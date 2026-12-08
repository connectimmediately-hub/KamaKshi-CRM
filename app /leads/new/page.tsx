"use client"
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co"
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
  return createClient(url, key)
}

export default function NewLeadPage() {
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [email, setEmail] = useState("")

  async function saveLead() {
    if (!name || !whatsapp) return alert("Name + WhatsApp chahiye")
    const supabase = getSupabase()
    const { error } = await supabase.from("leads").insert([
      { name, whatsapp, email: email || null, source: "New Lead" }
    ])
    if (error) alert(error.message)
    else {
      alert("Lead Saved!")
      window.location.href = "/lead"
    }
  }

  const btn = {
    background: "#ec4899",
    color: "white",
    border: "none",
    padding: "9px 16px",
    borderRadius: 20,
    cursor: "pointer",
    fontWeight: 600,
  } as const

  const input = {
    display: "block",
    margin: "8px 0",
    padding: 12,
    width: "100%",
    borderRadius: 10,
    border: "1.5px solid #f9a8d4",
    background: "white",
    outline: "none",
    boxSizing: "border-box" as const,
  } as const

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/demo"><button style={btn}>Demo</button></a>
        <a href="/main"><button style={btn}>Main</button></a>
        <a href="/ai-team"><button style={btn}>Gemini / AI Team</button></a>
        <a href="/lead"><button style={{ ...btn, background: "#6b7280" }}>All Leads</button></a>
      </div>

      <h2 style={{ marginTop: 20, color: "#831843" }}>New Lead - Join Now</h2>
      <p style={{ color: "#6b7280", marginTop: -8 }}>KamaKshi CRM - Grey Pink Theme</p>

      <div style={{ border: "1px solid #fbcfe8", padding: 16, marginTop: 12, borderRadius: 16, background: "#fdf2f8", boxShadow: "0 4px 20px rgba(236,72,153,0.12)" }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={input} />
        <input placeholder="WhatsApp / Phone - 91968..." value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={input} />
        <input placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} style={input} />
        <button onClick={saveLead} style={{ ...btn, width: "100%", padding: 12, fontSize: 16, marginTop: 6 }}>Save Lead</button>
      </div>
    </div>
  )
}

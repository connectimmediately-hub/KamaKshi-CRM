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

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/demo"><button>Demo</button></a>
        <a href="/main"><button>Main</button></a>
        <a href="/ai-team"><button>Gemini / AI Team</button></a>
        <a href="/lead"><button>All Leads</button></a>
      </div>

      <h2 style={{ marginTop: 16 }}>New Lead - Join Now</h2>
      <div style={{ border: "1px solid #ddd", padding: 12, marginTop: 12, borderRadius: 8 }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
        <input placeholder="WhatsApp / Phone - 91968..." value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
        <input placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} style={{ display: "block", margin: 6, padding: 8, width: "100%" }} />
        <button onClick={saveLead}>Save Lead</button>
      </div>
    </div>
  )
}

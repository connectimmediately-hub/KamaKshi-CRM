"use client"
import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"

export default function DashboardPage() {
  const [count, setCount] = useState(0)
  const [leads, setLeads] = useState<any[]>([])

  useEffect(() => {
    async function load() {
      try {
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL
        const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        if (!url || !key) return
        const supabase = createClient(url, key)
        const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(20)
        if (data) {
          setLeads(data)
          setCount(data.length)
        }
      } catch (e) {
        console.log(e)
      }
    }
    load()
  }, [])

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/website"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Website</button></a>
<a href="/studio"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Studio</button></a>
        <a href="/"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Home</button></a>
        <a href="/lead"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>All Leads</button></a>
        <a href="/leads/new"><button style={{ background: "#6b7280", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>+ New Lead</button></a>
      </div>

      <h2 style={{ color: "#831843", marginTop: 20 }}>Dashboard</h2>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ background: "#fdf2f8", border: "1px solid #fbcfe8", borderRadius: 16, padding: 16, minWidth: 140 }}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Total Leads</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#ec4899" }}>{count}</div>
        </div>
        <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 16, padding: 16, minWidth: 140 }}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Status</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#374151" }}>Working ✅</div>
        </div>
      </div>

      <h3 style={{ color: "#831843", marginTop: 20 }}>Recent Leads</h3>
      {leads.length === 0 && <p style={{ color: "#6b7280" }}>No leads yet. Pehle New Lead se add karo.</p>}
      {leads.map((l: any) => (
        <div key={l.id} style={{ background: "white", border: "1px solid #fbcfe8", borderRadius: 12, padding: 12, marginBottom: 8 }}>
          <b>{l.name}</b> <span style={{ color: "#6b7280" }}>• {l.whatsapp}</span>
          <div style={{ color: "#6b7280", fontSize: 13 }}>{l.email || ""}</div>
        </div>
      ))}
    </div>
  )
}

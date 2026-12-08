"use client"
import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"

export default function DashboardPage() {
  const [count, setCount] = useState(0)
  const [leads, setLeads] = useState<any[]>([])
  const [status, setStatus] = useState("Checking...")
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    async function load() {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      if (!url || !key) {
        setStatus("Not Connected ❌")
        setErrorMsg("Vercel me NEXT_PUBLIC_SUPABASE_URL / ANON_KEY missing hai")
        return
      }
      try {
        const supabase = createClient(url, key)
        const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false })
        if (error) {
          setStatus("Error ❌")
          setErrorMsg(error.message)
          return
        }
        setStatus("Connected ✅")
        setLeads(data || [])
        setCount((data || []).length)
      } catch (e: any) {
        setStatus("Error ❌")
        setErrorMsg(e.message)
      }
    }
    load()
  }, [])

  const btn = { background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600, cursor: "pointer" } as const

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/"><button style={btn}>Home</button></a>
        <a href="/lead"><button style={btn}>All Leads</button></a>
        <a href="/leads/new"><button style={{ ...btn, background: "#6b7280" }}>+ New Lead</button></a>
        <a href="/website"><button style={btn}>Website</button></a>
        <a href="/studio"><button style={btn}>Studio</button></a>
      </div>

      <h2 style={{ color: "#831843", marginTop: 20 }}>Dashboard</h2>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ background: "#fdf2f8", border: "1px solid #fbcfe8", borderRadius: 16, padding: 16, minWidth: 140 }}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Total Leads (Supabase)</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#ec4899" }}>{count}</div>
        </div>
        <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 16, padding: 16, minWidth: 160 }}>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Supabase Status</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#374151" }}>{status}</div>
        </div>
      </div>

      {errorMsg && <p style={{ color: "red", background: "#fff1f2", padding: 10, borderRadius: 10 }}>{errorMsg}</p>}

      <h3 style={{ color: "#831843", marginTop: 20 }}>Recent Leads - All from Supabase</h3>
      {leads.length === 0 && <p style={{ color: "#6b7280" }}>No leads yet.</p>}
      {leads.map((l: any) => (
        <div key={l.id} style={{ background: "white", border: "1px solid #fbcfe8", borderRadius: 12, padding: 12, marginBottom: 8 }}>
          <b>{l.name}</b> <span style={{ color: "#6b7280" }}>• {l.whatsapp}</span>
          <div style={{ color: "#6b7280", fontSize: 13 }}>{l.email || ""} • {l.source || ""}</div>
        </div>
      ))}
    </div>
  )
}

"use client"
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co"
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
  return createClient(url, key)
}

// --- Gemini AI Reply ---
async function getGeminiReply(msg: string) {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
  if (!apiKey) return "Gemini Key nahi mili, Vercel me NEXT_PUBLIC_GEMINI_API_KEY dalo."
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: `Tum KamaKshi CRM ki helpful assistant ho. Lead se pyar se Hinglish me baat karo. Lead ka message: ${msg}` }] }] })
    })
    const data = await res.json()
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, samajh nahi aaya, phir se bolo?"
  } catch (e) { return "AI me thoda issue hai, thodi der me try karo." }
}

type ChatMsg = { from: "lead" | "me" | "ai", text: string }

export default function NewLeadPage() {
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [email, setEmail] = useState("")
  const [mode, setMode] = useState<"ai" | "manual">("ai")
  const [chat, setChat] = useState<ChatMsg[]>([
    { from: "ai", text: "Namaste! Main KamaKshi CRM Assistant hu. Aapko kis course me interest hai?" }
  ])
  const [msg, setMsg] = useState("")
  const [typing, setTyping] = useState(false)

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

  async function sendMsg() {
    if (!msg.trim()) return
    const userMsg: ChatMsg = { from: "lead", text: msg }
    setChat(prev => [...prev, userMsg])
    setMsg("")
    // Supabase me save karo (table hoga to save hoga, nahi to ignore)
    try {
      const supabase = getSupabase()
      await supabase.from("lead_chats").insert([{ whatsapp, message: msg, sender: "lead", mode }])
    } catch {}
    if (mode === "ai") {
      setTyping(true)
      const reply = await getGeminiReply(msg)
      setTyping(false)
      setChat(prev => [...prev, { from: "ai", text: reply }])
    }
  }

  function sendManualReply() {
    if (!msg.trim()) return
    setChat(prev => [...prev, { from: "me", text: msg }])
    setMsg("")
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

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* LEFT - Lead Form - Ye Wala Same Hai */}
        <div style={{ flex: 1, minWidth: 300, border: "1px solid #fbcfe8", padding: 16, marginTop: 12, borderRadius: 16, background: "#fdf2f8", boxShadow: "0 4px 20px rgba(236,72,153,0.12)" }}>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={input} />
          <input placeholder="WhatsApp / Phone - 91968..." value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={input} />
          <input placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} style={input} />
          <button onClick={saveLead} style={{ ...btn, width: "100%", padding: 12, fontSize: 16, marginTop: 6 }}>Save Lead</button>
        </div>

        {/* RIGHT - Chat Box - Naya Add Hua */}
        <div style={{ flex: 1, minWidth: 300, border: "1px solid #fbcfe8", marginTop: 12, borderRadius: 16, background: "white", overflow: "hidden", boxShadow: "0 4px 20px rgba(236,72,153,0.12)" }}>
          <div style={{ background: "#831843", color: "white", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b>💬 Lead Chat</b>
            <span style={{ fontSize: 12, background: mode === "ai" ? "#22c55e" : "#f59e0b", padding: "4px 8px", borderRadius: 20 }}>{mode === "ai" ? "🤖 AI ON" : "👩 Manual"}</span>
          </div>

          <div style={{ display: "flex", gap: 8, padding: 10 }}>
            <button onClick={() => setMode("ai")} style={{ ...btn, flex: 1, background: mode === "ai" ? "#16a34a" : "#d1d5db", color: mode === "ai" ? "white" : "#374151" }}>🤖 AI ON</button>
            <button onClick={() => setMode("manual")} style={{ ...btn, flex: 1, background: mode === "manual" ? "#831843" : "#d1d5db", color: mode === "manual" ? "white" : "#374151" }}>👩 Tum Reply Karo</button>
          </div>

          <div style={{ height: 280, overflowY: "auto", padding: "0 12px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
            {chat.map((c, i) => (
              <div key={i} style={{ alignSelf: c.from === "lead" ? "flex-end" : "flex-start", background: c.from === "lead" ? "#ec4899" : c.from === "ai" ? "#fdf2f8" : "#e0e7ff", color: c.from === "lead" ? "white" : "#111", padding: "8px 12px", borderRadius: 14, maxWidth: "85%", fontSize: 14, border: "1px solid #fbcfe8" }}>
                <div style={{ fontSize: 10, opacity: 0.6, marginBottom: 2 }}>{c.from === "ai" ? "🤖 AI" : c.from === "me" ? "👩 Tum" : "👤 Lead"}</div>
                {c.text}
              </div>
            ))}
            {typing && <div style={{ fontSize: 13, color: "#6b7280" }}>AI likh raha hai...</div>}
          </div>

          <div style={{ display: "flex", gap: 8, padding: 12, borderTop: "1px solid #fbcfe8" }}>
            <input placeholder={mode === "ai" ? "Lead ka message likho - AI reply karega" : "Tumhara reply likho..."} value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => { if (e.key === "Enter") mode === "ai" ? sendMsg() : sendManualReply() }} style={{ ...input, margin: 0, flex: 1 }} />
            <button onClick={() => mode === "ai" ? sendMsg() : sendManualReply()} style={{ ...btn, background: "#831843" }}>Send</button>
          </div>
          <p style={{ fontSize: 11, color: "#9ca3af", textAlign: "center", paddingBottom: 10, margin: 0 }}>{mode === "ai" ? "AI Mode me hai - Gemini reply karega" : "Manual Mode me hai - AI ruka hua hai, tum reply kar rahi ho"}</p>
        </div>
      </div>
    </div>
  )
}

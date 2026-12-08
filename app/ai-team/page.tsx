"use client"
import { useState } from "react"

export default function AITeamPage() {
  const [msg, setMsg] = useState("")
  const [chat, setChat] = useState<{ q: string, a: string }[]>([])
  const [loading, setLoading] = useState(false)

  async function ask() {
    if (!msg) return
    const q = msg
    setMsg("")
    setLoading(true)
    const res = await fetch("/api/gemini", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: q }) })
    const data = await res.json()
    setChat([...chat, { q, a: data.reply }])
    setLoading(false)
  }

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Home</button></a>
        <a href="/dashboard"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Dashboard</button></a>
        <a href="/main"><button style={{ background: "#6b7280", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Main</button></a>
      </div>

      <h2 style={{ color: "#831843", marginTop: 20 }}>Gemini - Inside CRM ✨</h2>
      <p style={{ color: "#6b7280" }}>Ab Gemini bahar nahi jayega, yahin chalega.</p>

      <div style={{ background: "white", border: "1px solid #fbcfe8", borderRadius: 16, padding: 12, minHeight: 200 }}>
        {chat.length === 0 && <p style={{ color: "#6b7280" }}>Jaise: Class 6 Maths ke liye notes banao, ya Tuition 1 ke liye quiz banao</p>}
        {chat.map((c, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ background: "#fdf2f8", padding: 10, borderRadius: 10 }}><b>You:</b> {c.q}</div>
            <div style={{ background: "#f3f0f1", padding: 10, borderRadius: 10, marginTop: 4, whiteSpace: "pre-wrap" }}><b>Gemini:</b> {c.a}</div>
          </div>
        ))}
        {loading && <p style={{ color: "#ec4899" }}>Gemini soch raha hai...</p>}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Gemini se kuch pucho..." style={{ flex: 1, padding: 12, borderRadius: 20, border: "1.5px solid #f9a8d4", outline: "none" }} />
        <button onClick={ask} style={{ background: "#ec4899", color: "white", border: "none", padding: "10px 20px", borderRadius: 20, fontWeight: 600 }}>Send</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
        <button onClick={() => setMsg("Class 6 Maths ke liye notes banao")} style={{ background: "white", border: "1px solid #fbcfe8", padding: "8px 12px", borderRadius: 20 }}>Maths Notes</button>
        <button onClick={() => setMsg("Science ke liye quiz banao")} style={{ background: "white", border: "1px solid #fbcfe8", padding: "8px 12px", borderRadius: 20 }}>Science Quiz</button>
        <button onClick={() => setMsg("English ke liye homework banao")} style={{ background: "white", border: "1px solid #fbcfe8", padding: "8px 12px", borderRadius: 20 }}>English Homework</button>
      </div>
    </div>
  )
}

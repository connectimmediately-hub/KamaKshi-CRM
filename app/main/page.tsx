"use client"
import { useState } from "react"

export default function MainPage() {
  const [speaking, setSpeaking] = useState(false)
  const [text, setText] = useState("Hello! Main AshmaKshi hoon, tumhari Talking Teacher. Aaj kya padhna hai?")

  const speak = () => {
    if (!("speechSynthesis" in window)) {
      alert("Is browser me voice nahi chalegi, Chrome me kholo")
      return
    }
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = "hi-IN"
    u.rate = 0.9
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    window.speechSynthesis.speak(u)
  }

  return (
    <div style={{ minHeight: "100vh", padding: 20, background: "#fdf2f8", fontFamily: "sans-serif", textAlign: "center" }}>
      <a href="/dashboard"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "8px 16px", borderRadius: 20, cursor: "pointer" }}>← Dashboard</button></a>
      
      <h1 style={{ color: "#831843", fontSize: 32, marginTop: 20 }}>AshmaKshi - Talking Teacher 🔊</h1>
      <p style={{ color: "#6b7280" }}>Hello! Main AshmaKshi hoon</p>

      <div style={{ background: "white", maxWidth: 500, margin: "20px auto", padding: 20, borderRadius: 20, border: "2px solid #fbcfe8" }}>
        <div style={{ fontSize: 60 }}>👩‍🏫</div>
        <p style={{ fontSize: 18 }}>{text}</p>
        <textarea value={text} onChange={(e) => setText(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginTop: 10 }} rows={3} />
        <br />
        <button onClick={speak} style={{ background: "#ec4899", color: "white", border: "none", padding: "12px 24px", borderRadius: 25, fontSize: 16, fontWeight: 700, marginTop: 12, cursor: "pointer" }}>
          {speaking ? "🔊 Bol rahi hoon..." : "🔊 AshmaKshi Bolo"}
        </button>
        <br />
        <button onClick={() => window.speechSynthesis.cancel()} style={{ background: "#6b7280", color: "white", border: "none", padding: "8px 16px", borderRadius: 20, marginTop: 10, cursor: "pointer" }}>Stop</button>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => setText("Chalo Maths padhte hai. 2 plus 2 kitna hota hai?")} style={{ background: "#fbcfe8", border: "none", padding: "8px 14px", borderRadius: 20, cursor: "pointer" }}>Maths</button>
        <button onClick={() => setText("Chalo Science padhte hai. Paani ko Hindi me Jal kehte hai.")} style={{ background: "#bfdbfe", border: "none", padding: "8px 14px", borderRadius: 20, cursor: "pointer" }}>Science</button>
        <button onClick={() => setText("Chalo English padhte hai. Hello ka matlab Namaste hota hai.")} style={{ background: "#fef08a", border: "none", padding: "8px 14px", borderRadius: 20, cursor: "pointer" }}>English</button>
      </div>
    </div>
  )
}


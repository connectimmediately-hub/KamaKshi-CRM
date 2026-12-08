"use client"
import { useState } from "react"

export default function AshmaKshiTalk() {
  const [text, setText] = useState("Hello bachon! Main AshmaKshi hoon. Aaj hum Maths padhenge, maza aayega!")
  const [speaking, setSpeaking] = useState(false)

  function speak() {
    if (!("speechSynthesis" in window)) return alert("Is browser me voice nahi chalega, Chrome me kholo")
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = "hi-IN"
    u.rate = 0.95
    u.onend = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(u)
  }

  function stop() {
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return (
    <div style={{ background: "#fdf2f8", border: "1px solid #fbcfe8", borderRadius: 20, padding: 16, marginTop: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#ec4899", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👩‍🏫</div>
        <div>
          <b style={{ color: "#831843", fontSize: 18 }}>AshmaKshi - Talking Teacher</b>
          <div style={{ color: "#6b7280", fontSize: 13 }}>{speaking ? "Bol rahi hoon... 🔊" : "Ready hoon 💬"}</div>
        </div>
      </div>

      <textarea value={text} onChange={e => setText(e.target.value)} style={{ width: "100%", marginTop: 12, padding: 10, borderRadius: 12, border: "1.5px solid #f9a8d4", outline: "none", minHeight: 60, boxSizing: "border-box" }} />

      <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        <button onClick={speak} style={{ background: "#ec4899", color: "white", border: "none", padding: "10px 18px", borderRadius: 20, fontWeight: 600 }}>🔊 AshmaKshi Bolo</button>
        <button onClick={stop} style={{ background: "#6b7280", color: "white", border: "none", padding: "10px 18px", borderRadius: 20, fontWeight: 600 }}>Stop</button>
        <button onClick={() => setText("Hello bachon! Aaj hum Science padhenge. Taiyaar ho?")} style={{ background: "white", border: "1px solid #fbcfe8", padding: "10px 14px", borderRadius: 20 }}>Science Bolo</button>
        <button onClick={() => setText("Hello bachon! Aaj hum English padhenge. Chalo shuru karte hain!")} style={{ background: "white", border: "1px solid #fbcfe8", padding: "10px 14px", borderRadius: 20 }}>English Bolo</button>
      </div>
    </div>
  )
}

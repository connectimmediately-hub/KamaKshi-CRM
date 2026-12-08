"use client"
import { useState } from "react"
export default function MainPage() {
  const [speaking, setSpeaking] = useState(false)
  const [text, setText] = useState("Hello! Main AshmaKshi hoon, tumhari Talking Teacher.")
  const speak = () => {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = "hi-IN"
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    window.speechSynthesis.speak(u)
  }
  return (
    <div style={{ minHeight: "100vh", padding: 20, background: "#fdf2f8", textAlign: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#831843" }}>AshmaKshi - Talking Teacher 🔊</h1>
      <p>{text}</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} style={{ width: "90%", maxWidth: 500, padding: 10, borderRadius: 10 }} rows={3} />
      <br />
      <button onClick={speak} style={{ background: "#ec4899", color: "white", border: "none", padding: "12px 24px", borderRadius: 25, marginTop: 12, cursor: "pointer", fontWeight: 700 }}>
        {speaking ? "Bol rahi hoon..." : "AshmaKshi Bolo"}
      </button>
    </div>
  )
}

"use client"
import { useState } from "react"

export default function Home() {
  const [speaking, setSpeaking] = useState(false)

  const bolo = () => {
    const text = "Hello! Main AshmaKshi hoon. Aaj hum Fractions seekhenge. Dekho, ek pizza ke chaar tukde kiye. Ek tukda khaya, matlab one by four. Do tukde khaye, matlab two by four. Teen tukde khaye, matlab three by four. Aur pura pizza khaya, matlab four by four, jo ek pura hota hai. Samajh aaya? Fractions kitne aasan hai na? Thank you!"
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = "hi-IN"
    utter.onend = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>AshmaKshi - Talking Teacher</h1>
      <button onClick={bolo} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10 }}>
        {speaking ? "Bol Rahi Hu..." : "AshmaKshi Bolo"}
      </button>
      <div style={{ marginTop: 30, border: "2px solid #7c3aed", padding: 20, borderRadius: 15 }}>
        <h2>Payment - 1-to-1 Class</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Roz</p>
        <button style={{ padding: "12px 20px", background: "green", color: "white", border: "none", borderRadius: 10 }}>Pay Rs.101 - Join Class</button>
      </div>
    </div>
  )
}

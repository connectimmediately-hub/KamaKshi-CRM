"use client"
import { useState } from "react"

export default function Home() {
  const [speaking, setSpeaking] = useState(false)

  const bolo = () => {
    const text = "Hello! Main AshmaKshi hoon. Aaj hum Fractions seekhenge. Ek pizza ke chaar tukde, ek khaya matlab one by four."
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = "hi-IN"
    utter.onend = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>AshmaKshi - Talking Teacher</h1>
      <p>Hello! Main AshmaKshi hoon. Aaj hum Fractions seekhenge.</p>

      <button onClick={bolo} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10 }}>
        {speaking ? "Bol Rahi Hu..." : "AshmaKshi Bolo"}
      </button>

      <div style={{ marginTop: 30, border: "2px solid #7c3aed", padding: 20, borderRadius: 15 }}>
        <h2>Payment - 1-to-1 Class</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Roz</p>
        <p>Maths - Fractions - Pizza Example</p>
        <p>UPI / GPay / PhonePe Se Pay Karo</p>
        <button style={{ padding: "12px 20px", fontSize: 18, background: "green", color: "white", border: "none", borderRadius: 10 }}>
          Pay Rs.101 - Join Class
        </button>
      </div>

      <p style={{ marginTop: 20 }}>Thank You For Demo! - AshmaKshi - Maths</p>
    </div>
  )
}

"use client"
import { useState } from "react"

export default function NewPage() {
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
    <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Hi, Main AjAkshi Hu!</h1>
      <p>Hello! Main AshmaKshi hoon. Aaj hum Fractions seekhenge.</p>

      <button onClick={bolo} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10 }}>
        {speaking ? "Bol Rahi Hu..." : "AjAkshi Bolo"}
      </button>

      <div style={{ marginTop: 30, border: "2px solid green", padding: 20, borderRadius: 15 }}>
        <h2>Payment Details - AjAkshi</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Roz</p>
        <p>1-to-1 Class - Maths - Fractions</p>
        <p>UPI / GPay / PhonePe</p>
        <button style={{ padding: "12px 20px", background: "green", color: "white", border: "none", borderRadius: 10, fontSize: 18 }}>
          Pay Rs.101
        </button>
      </div>
    </div>
  )
}

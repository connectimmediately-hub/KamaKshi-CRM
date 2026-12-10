"use client"
export default function Home() {
  const puraScript = "Hello! I am AshmaKshi. Today we will learn Fractions with Pizza. We took one pizza and cut it into four equal pieces. We ate one piece, that means one by four. We ate two pieces, that means two by four. We ate three pieces, that means three by four. And when we ate full pizza, that means four by four, which is one full pizza. See, Fractions are so easy. Thank you children! And for 1 to 1 class, fees is only 101 rupees per day. You can pay 101 rupees and join my class. I will teach you Maths with fun!"
  const bolo = () => {
    window.speechSynthesis.cancel()
    const parts = puraScript.split(". ")
    let i = 0
    const bolna = () => {
      if (i >= parts.length) return
      const utter = new SpeechSynthesisUtterance(parts[i])
      utter.lang = "en-IN"
      utter.rate = 0.9
      utter.onend = () => { i++; bolna() }
      window.speechSynthesis.speak(utter)
    }
    bolna()
  }
  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>AshmaKshi - Talking Teacher</h1>
      <p>Today Topic - Fractions With Pizza</p>
      <button onClick={bolo} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10 }}>
        AshmaKshi Speak
      </button>
      <div style={{ marginTop: 30, border: "2px solid #7c3aed", padding: 20, borderRadius: 15 }}>
        <h2>Payment - 1-to-1 Class</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Day</p>
      </div>
    </div>
  )
}

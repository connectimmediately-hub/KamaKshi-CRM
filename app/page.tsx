"use client"
export default function Home() {
  const ashmakshiLesson = "Hello! I am AshmaKshi. Today we will learn Fractions with Pizza. We took one pizza and cut it into four equal pieces. We ate one piece, that means one by four. We ate two pieces, that means two by four. We ate three pieces, that means three by four. And when we ate full pizza, that means four by four, which is one full pizza. See, Fractions are so easy. Thank you children!"
  const ajakshiLesson = "Hello! I am AjAkshi. Today we will learn Fractions with Pizza. We took one pizza and cut it into four equal pieces. We ate one piece, that means one by four. We ate two pieces, that means two by four. We ate three pieces, that means three by four. And when we ate full pizza, that means four by four, which is one full pizza. See, Fractions are so easy. Thank you children!"
  const payment = "Now listen payment details. For 1 to 1 class, fees is only 101 rupees per day. You can pay 101 rupees and join my class. I will teach you Maths with fun!"

  const bolo = (text: string) => {
    window.speechSynthesis.cancel()
    const parts = text.split(". ")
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
      <h1>Talking Teachers</h1>

      <div style={{ border: "2px solid #7c3aed", padding: 20, borderRadius: 15, marginBottom: 20 }}>
        <h2>1. AshmaKshi</h2>
        <p>Today Topic - Fractions With Pizza</p>
        <button onClick={() => bolo(ashmakshiLesson)} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10, margin: 5 }}>
          AshmaKshi Speak - Lesson
        </button>
      </div>

      <div style={{ border: "2px solid green", padding: 20, borderRadius: 15, marginBottom: 20 }}>
        <h2>2. AjAkshi</h2>
        <p>Today Topic - Fractions With Pizza</p>
        <button onClick={() => bolo(ajakshiLesson)} style={{ padding: "12px 20px", fontSize: 18, background: "green", color: "white", border: "none", borderRadius: 10, margin: 5 }}>
          AjAkshi Speak - Lesson
        </button>
      </div>

      <div style={{ border: "2px solid orange", padding: 20, borderRadius: 15 }}>
        <h2>Payment - 1-to-1 Class</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Day</p>
        <button onClick={() => bolo(payment)} style={{ padding: "12px 20px", fontSize: 18, background: "orange", color: "white", border: "none", borderRadius: 10, margin: 5 }}>
          Speak Payment Details
        </button>
      </div>
    </div>
  )
}

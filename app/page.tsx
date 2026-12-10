"use client"
export default function Home() {
  const ashmakshiLesson = "Hello! I am AshmaKshi. Today we will learn Fractions with Pizza. We took one pizza and cut it into four equal pieces. We ate one piece, that means one by four. We ate two pieces, that means two by four. We ate three pieces, that means three by four. And when we ate full pizza, that means four by four, which is one full pizza. See, Fractions are so easy. We will meet Maths with fun!"
  const ajakshiLesson = "Hello! I am AjAkshi. Today we will learn English Tenses. There are three tenses. Present Tense, Past Tense, and Future Tense. Present Tense means now. For example, I eat pizza. Past Tense means before. For example, I ate pizza yesterday. Future Tense means after. For example, I will eat pizza tomorrow. See, Tenses are so easy. We will meet English with fun!"
  const payment = "Now listen full payment details for 1 to 1 class. Daily fees is only 101 rupees per day. Weekly fees is only 599 rupees per week. Monthly fees is only 1000 rupees per month. Six months fees is only 9999 rupees for six months. Yearly fees is only 16999 rupees for one full year. You can pay by scanning my QR code. You can pay any plan and join my class. We will meet with fun! Thank you children!"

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
        <p>Today Topic - English Tenses</p>
        <button onClick={() => bolo(ajakshiLesson)} style={{ padding: "12px 20px", fontSize: 18, background: "green", color: "white", border: "none", borderRadius: 10, margin: 5 }}>
          AjAkshi Speak - Lesson
        </button>
      </div>

      <div style={{ border: "2px solid orange", padding: 20, borderRadius: 15 }}>
        <h2>Full Payment Details - 1-to-1 Class</h2>
        <p style={{ fontSize: 20, fontWeight: "bold" }}>Daily - Rs.101 / Day</p>
        <p style={{ fontSize: 20, fontWeight: "bold" }}>Weekly - Rs.599 / Week</p>
        <p style={{ fontSize: 20, fontWeight: "bold" }}>Monthly - Rs.1000 / Month</p>
        <p style={{ fontSize: 20, fontWeight: "bold" }}>6 Months - Rs.9999 / 6 Months</p>
        <p style={{ fontSize: 20, fontWeight: "bold" }}>Yearly - Rs.16999 / Year</p>
        
        <h3>Scan QR To Pay</h3>
        <img src="/qr.png" alt="Scan QR To Pay" style={{ width: 220, height: 260, border: "2px solid black", borderRadius: 10 }} />
        <p>Scan Karke Pay Karo</p>

        <button onClick={() => bolo(payment)} style={{ padding: "12px 20px", fontSize: 18, background: "orange", color: "white", border: "none", borderRadius: 10, margin: 5 }}>
          Speak Full Payment Details
        </button>
      </div>
    </div>
  )
}

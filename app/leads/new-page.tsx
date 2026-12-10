"use client"
export default function NewPage() {
  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Hi, Main AjAkshi Hu!</h1>
      <p>Welcome to My Page!</p>

      <div style={{ marginTop: 20, border: "2px solid green", padding: 20, borderRadius: 15 }}>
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

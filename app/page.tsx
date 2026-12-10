"use client"
export default function Home() {
  const puraScript = "Hello! Main AshmaKshi hoon, aur main AjAkshi hoon. Aaj hum dono milke Fractions seekhenge. Dekho bachcho, ek pizza liya, uske chaar barabar tukde kiye. Ek tukda khaya, matlab one by four. Do tukde khaye, matlab two by four. Teen tukde khaye, matlab three by four. Aur jab pura pizza kha liya, matlab four by four, jo ek pura pizza hota hai. Dekha, Fractions kitne aasan hai. Ek pizza se humne pura Fractions seekh liya. Thank you bachcho! Ab next class me milte hai, Maths seekhenge, masti ke saath!"
  const bolo = () => {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(puraScript)
    utter.lang = "hi-IN"
    utter.rate = 0.9
    window.speechSynthesis.speak(utter)
  }
  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>AshmaKshi - Talking Teacher</h1>
      <p>Hello! Aaj hum Fractions seekhenge. Pizza Example Se!</p>
      <button onClick={bolo} style={{ padding: "12px 20px", fontSize: 18, background: "#7c3aed", color: "white", border: "none", borderRadius: 10 }}>
        AshmaKshi Bolo - Pura Suno
      </button>
      <div style={{ marginTop: 30, border: "2px solid #7c3aed", padding: 20, borderRadius: 15 }}>
        <h2>Payment - 1-to-1 Class</h2>
        <p style={{ fontSize: 24, fontWeight: "bold" }}>Rs.101 / Roz</p>
        <button style={{ padding: "12px 20px", background: "green", color: "white", border: "none", borderRadius: 10, fontSize: 18 }}>Pay Rs.101 - Join Class</button>
      </div>
    </div>
  )
}

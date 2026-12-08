"use client"
export default function WebsitePage() {
  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Home</button></a>
        <a href="/dashboard"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Dashboard</button></a>
        <a href="/studio"><button style={{ background: "#6b7280", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Studio</button></a>
      </div>
      <h2 style={{ color: "#831843", marginTop: 20 }}>Website</h2>
      <p style={{ color: "#6b7280" }}>Tumhari public website ka preview yahan aayega.</p>
      <div style={{ background: "white", border: "1px solid #fbcfe8", borderRadius: 16, padding: 16 }}>
        <h3 style={{ color: "#831843", margin: 0 }}>KamaKshi CRM</h3>
        <p style={{ color: "#6b7280" }}>Leads • WhatsApp • AI Team - sab ek jagah.</p>
        <a href="/leads/new"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "10px 18px", borderRadius: 20, fontWeight: 600 }}>Join Now</button></a>
      </div>
    </div>
  )
}

"use client"
export default function StudioPage() {
  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f3f0f1", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a href="/"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Home</button></a>
        <a href="/dashboard"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Dashboard</button></a>
        <a href="/website"><button style={{ background: "#6b7280", color: "white", border: "none", padding: "9px 16px", borderRadius: 20, fontWeight: 600 }}>Website</button></a>
      </div>
      <h2 style={{ color: "#831843", marginTop: 20 }}>Studio</h2>
      <p style={{ color: "#6b7280" }}>Yahan se apna page / design banao.</p>
      <div style={{ background: "#fdf2f8", border: "1px solid #fbcfe8", borderRadius: 16, padding: 16 }}>
        <p>✅ Studio Working Hai</p>
        <a href="/leads/new"><button style={{ background: "#ec4899", color: "white", border: "none", padding: "10px 18px", borderRadius: 20, fontWeight: 600 }}>+ New Lead</button></a>
      </div>
    </div>
  )
}

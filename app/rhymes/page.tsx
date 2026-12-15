"use client";
import { useState } from "react";

export default function Page() {
  const [showFrench, setShowFrench] = useState(false);
  const [showAcceptance, setShowAcceptance] = useState(false);

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>
      
      <h1>🎤 Our Academy Thunder</h1>
      <h2>Rhymes Competition - Every Wednesday</h2>
      <p><b>Ashmakshi & Ajakshy Speaking - 1 Minute Video</b></p>

      {/* VIDEO */}
      <div style={{ background: "#000", color: "#fff", padding: "30px", borderRadius: "12px" }}>
        <p>📹 Video Here - 1 Min</p>
        <video controls width="100%" src="/videos/ashmakshi-ajakshy.mp4">
          Your browser does not support video.
        </video>
        <p>Ashmakshi & Ajakshy Speaking Video</p>
      </div>

      {/* PART 1 - PEHLE WALA SPEAKING */}
      <div style={{ background: "#FFF3CD", padding: "15px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>Part 1 - English + Hindi Poem</h3>
        <p><b>Ashmakshi:</b> Hello friends! I am Ashmakshi!</p>
        <p><b>Ajakshy:</b> Hello! I am Ajakshy! Today we learn a Hindi poem!</p>
        <p><b>Both - Hindi Poem:</b><br />
        Machli jal ki rani hai,<br />
        Jeevan uska paani hai,<br />
        Haath lagao to dar jayegi,<br />
        Bahar nikalo to mar jayegi!
        </p>
      </div>

      {/* PART 2 - FRENCH */}
      <button onClick={() => setShowFrench(!showFrench)} style={{ marginTop: "15px", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" }}>
        {showFrench ? "Hide French" : "Show French Explanation"}
      </button>
      {showFrench && (
        <div style={{ background: "#D1ECF1", padding: "15px", borderRadius: "10px", marginTop: "10px" }}>
          <h3>Part 2 - French Explanation</h3>
          <p>Le poisson est la reine de l&apos;eau,<br />Sa vie, c&apos;est l&apos;eau!</p>
          <p>Meaning: Fish can live only in water.</p>
        </div>
      )}

      {/* PART 3 - FRENCH ACCEPTANCE */}
      <button onClick={() => setShowAcceptance(!showAcceptance)} style={{ marginTop: "15px", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" }}>
        {showAcceptance ? "Hide Acceptance" : "Show French Acceptance"}
      </button>
      {showAcceptance && (
        <div style={{ background: "#D4EDDA", padding: "15px", borderRadius: "10px", marginTop: "10px" }}>
          <h3>Part 3 - French Acceptance</h3>
          <p>Merci beaucoup!<br />
          Nous sommes très heureux!<br />
          Nous acceptons ce prix avec joie!<br />
          Merci à Our Academy Thunder!</p>
          <p>Thank you so much! We accept this prize with joy!</p>
        </div>
      )}

      <p style={{ marginTop: "20px" }}>Total Time: 1 Minute | Nursery, LKG, UKG | State Level Qualifier</p>
      <button style={{ background: "#FF5722", color: "#fff", padding: "12px 25px", border: "none", borderRadius: "8px" }}>
        Register - Rs 150
      </button>
    </div>
  );
}
const referenceId = "THUNDER-" + Math.floor(100 + Math.random() * 900);
// 1. Supabase me lead save karo
// 2. Phir email function call karo
await fetch("/api/send-lead-email", {
  method: "POST",
  body: JSON.stringify({
    student_name: studentName,
    email: email,
    reference_id: referenceId,
    course: course
  })
});


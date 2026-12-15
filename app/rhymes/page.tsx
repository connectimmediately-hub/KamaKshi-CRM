"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

// Supabase Connect - Yahan Apni Key Daalo
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Page() {
  const [showFrench, setShowFrench] = useState(false);
  const [showAcceptance, setShowAcceptance] = useState(false);
  const [form, setForm] = useState({ studentName: "", parentName: "", phone: "", email: "", className: "Nursery", course: "Rhymes Competition Rs 150", days: "Weekdays", time: "1 Hr Slot" });
  const [referenceId, setReferenceId] = useState("");
  const [registered, setRegistered] = useState(false);

  const handleRegister = async () => {
    const refId = "THUNDER-" + Math.floor(100 + Math.random() * 900);
    setReferenceId(refId);

    // 1. Supabase me lead save
    const { error } = await supabase.from("leads").insert([{
      student_name: form.studentName,
      parent_name: form.parentName,
      phone: form.phone,
      email: form.email,
      course: form.course,
      reference_id: refId,
    }]);
    if (error) { alert("Error: " + error.message); return; }

    // 2. Email bhejo - Reference ID ke saath
    await fetch("/api/send-lead-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_name: form.studentName, email: form.email, reference_id: refId, course: form.course }),
    });
    setRegistered(true);
    alert("Registration Done! Reference ID: " + refId + " - Email bhej diya!");
  };

  return (
    <div style={{ maxWidth: "750px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>

      <h1>🎤 Our Academy Thunder</h1>
      <h2>Rhymes Competition - Every Wednesday</h2>
      <p>To qualify for State Level | Nursery, LKG, UKG | Fees: Only Rs 150</p>

      {/* ===== ASHMAKSHI & AJAKSHY SPEAKING ===== */}
      <div style={{ background: "#000", color: "#fff", padding: "30px", borderRadius: "12px" }}>
        <p>📹 Ashmakshi & Ajakshy Speaking - 1 Min Video</p>
        <video controls width="100%" src="/videos/ashmakshi-ajakshy.mp4">Your browser does not support video.</video>
      </div>

      {/* PEHLE WALA SPEAKING - DELETE MAT KARNA */}
      <div style={{ background: "#FFF3CD", padding: "15px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>Part 1 - Pehle Wala Speaking</h3>
        <p><b>Ashmakshi:</b> Hello friends! I am Ashmakshi!</p>
        <p><b>Ajakshy:</b> Hello! I am Ajakshy! Today we learn a Hindi poem!</p>
        <p><b>Both:</b><br />Machli jal ki rani hai,<br />Jeevan uska paani hai,<br />Haath lagao to dar jayegi,<br />Bahar nikalo to mar jayegi!</p>
      </div>

      {/* CONTINUATION */}
      <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>Part 2 - Continuation</h3>
        <p><b>Ashmakshi:</b> Friends, did you like our poem?</p>
        <p><b>Ajakshy:</b> Yes! Now we will tell you what it means!</p>
        <p><b>Ashmakshi:</b> Machli means fish. Fish lives only in water.</p>
        <p><b>Ajakshy:</b> So we should love animals and take care of them!</p>
        <p><b>Both:</b> Thank you for listening to us!</p>
      </div>

      {/* FRENCH */}
      <button onClick={() => setShowFrench(!showFrench)} style={{ marginTop: "15px", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" }}>
        {showFrench ? "Hide French" : "Show French Explanation"}
      </button>
      {showFrench && (
        <div style={{ background: "#D1ECF1", padding: "15px", borderRadius: "10px", marginTop: "10px" }}>
          <h3>French Explanation</h3>
          <p>Le poisson est la reine de l&apos;eau,<br />Sa vie, c&apos;est l&apos;eau!</p>
        </div>
      )}
      <button onClick={() => setShowAcceptance(!showAcceptance)} style={{ marginTop: "15px", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", marginLeft: "10px" }}>
        {showAcceptance ? "Hide Acceptance" : "Show French Acceptance"}
      </button>
      {showAcceptance && (
        <div style={{ background: "#D4EDDA", padding: "15px", borderRadius: "10px", marginTop: "10px" }}>
          <h3>French Acceptance</h3>
          <p>Merci beaucoup!<br />Nous sommes très heureux!<br />Nous acceptons ce prix avec joie!<br />Merci à Our Academy Thunder!</p>
        </div>
      )}

      {/* ===== TUITION #tuition ===== */}
      <div id="tuition" style={{ background: "#E3F2FD", padding: "20px", borderRadius: "10px", marginTop: "30px" }}>
        <h2>1 To 1 Tuition - Rs 101</h2>
        <p>Select: Per Day / Monthly / Yearly | Class: 1st to 12th | Subject: English, Hindi, Science, Maths, Chemistry</p>
        <p>Syllabus will show after selecting Class + Subject</p>
      </div>

      {/* ===== AI TOOLS CLASS ===== */}
      <div style={{ background: "#F3E5F5", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
        <h2>AI Tools Class with Video and PPTs</h2>
        <p>1 Hr Class | Weekends OR Weekdays | Rs 101 - Per Day / Monthly / Yearly | Class 1st to 12th</p>
      </div>

      {/* ===== REGISTRATION FORM ===== */}
      <div style={{ background: "#fff", border: "1px solid #ddd", padding: "20px", borderRadius: "10px", marginTop: "30px", textAlign: "left" }}>
        <h2 style={{ textAlign: "center" }}>Registration Form</h2>
        <input placeholder="Student Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }} />
        <input placeholder="Parent Name" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }} />
        <input placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }} />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }} />
        <select value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }}>
          <option>Nursery</option><option>LKG</option><option>UKG</option>
          <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th</option><option>6th</option><option>7th</option><option>8th</option><option>9th</option><option>10th</option><option>11th</option><option>12th</option>
        </select>
        <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }}>
          <option>Rhymes Competition Rs 150</option><option>1 to 1 Tuition Rs 101</option><option>AI Tools Class Rs 101</option>
        </select>
        <select value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }}>
          <option>Weekdays</option><option>Weekends</option>
        </select>
        <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} style={{ width: "100%", padding: "10px", margin: "5px 0" }}>
          <option>1 Hr Slot</option><option>Morning</option><option>Evening</option>
        </select>
        <button onClick={handleRegister} style={{ width: "100%", background: "#FF5722", color: "#fff", padding: "12px", border: "none", borderRadius: "8px", marginTop: "10px" }}>
          Register Now
        </button>
        {registered && <p style={{ textAlign: "center", color: "green" }}>✅ Registered! Your Reference ID: <b>{referenceId}</b> - Email bhej diya!</p>}
      </div>

      {/* ===== QR - ONLY AFTER REGISTRATION ===== */}
      {registered && (
        <div style={{ background: "#FFF9C4", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
          <h3>Payment QR - Our Academy Thunder</h3>
          <p>Scan QR to Pay - Reference ID: {referenceId}</p>
          <p>[QR Image Yahan Aayega]</p>
        </div>
      )}

      {/* ===== UPLOAD VIDEO OR DOCUMENT ===== */}
      {registered && (
        <div style={{ background: "#F1F8E9", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
          <h3>Upload Video OR Document</h3>
          <p>Upload your Video / PDF / Document / PPT here</p>
          <input type="file" accept="video/*,.pdf,.doc,.docx,.ppt,.pptx" style={{ width: "100%" }} />
          <p style={{ fontSize: "12px" }}>Upload goes to Admin Only</p>
        </div>
      )}

      {/* ===== CERTIFICATE - ONLY AFTER ADMIN APPROVAL ===== */}
      <div style={{ background: "#E0F7FA", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
        <h3>Certificate</h3>
        <p>After payment clarification by Admin, Download Certificate button will appear here.</p>
        <p>Certificate will have Our Academy Thunder logo + Participant Name + Reference ID</p>
      </div>

      <p style={{ marginTop: "20px", fontSize: "12px" }}>All leads visible ONLY to Admin | No upload bot</p>
    </div>
  );
}

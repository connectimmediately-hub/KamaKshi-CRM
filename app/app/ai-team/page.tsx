"use client";
import { useState } from "react";
import Link from "next/link";

const aiTeam = [
  {
    name: "AshmaKshi",
    role: "AI Caller",
    emoji: "📞",
    color: "from-indigo-500 to-purple-500",
    desc: "24 Hrs Call karegi. Lead ko follow-up karegi, Demo ke liye bulayegi. Koi call miss nahi hoga.",
    points: ["24 Hrs Calling", "Auto Follow-up", "Demo Booking"],
    cta: "Call Demo Book Karo",
    link: "/lead",
  },
  {
    name: "AjaKshi",
    role: "AI Salesperson",
    emoji: "💰",
    color: "from-purple-500 to-pink-500",
    desc: "24 Hrs Sales karegi. Demo degi, Tuition samjhayegi aur QR Scan karwa ke Monthly Tuition lega.",
    points: ["Live Demo", "Tuition Plans", "QR Scan Payment"],
    cta: "Demo + Tuition Lo",
    link: "#ajakshi-plans",
  },
  {
    name: "Antanuvu",
    role: "AI Support Desk",
    emoji: "💬",
    color: "from-pink-500 to-orange-400",
    desc: "24 Hrs Doubt solve karega. Class 1 se 12 tak, koi bhi Subject. 1 Question FREE hai.",
    points: ["1 Question FREE", "Rs.150 / Question", "15 Mins Duration"],
    cta: "1 Free Question Pucho",
    link: "#antanuvu",
  },
  {
    name: "Achepatan",
    role: "AI Tutor",
    emoji: "👨‍🏫",
    color: "from-green-500 to-teal-500",
    desc: "Sale ke baad ye connect hoga. Subject + Topic ke hisab se Class lega aur saare queries solve karega.",
    points: ["Subject Wise Class", "Topic Wise Class", "All Queries Solved"],
    cta: "Class Book Karo",
    link: "#achepatan",
  },
];

const plans = [
  { cls: "Class 1 - 5", price: "₹999", per: "/ Month", subjects: "All Subjects" },
  { cls: "Class 6 - 10", price: "₹1,499", per: "/ Month", subjects: "All Subjects + Science / Maths Focus" },
  { cls: "Class 11 - 12", price: "₹1,999", per: "/ Month", subjects: "Physics / Chemistry / Maths / Bio" },
];

export default function AITeam() {
  const [selectedClass, setSelectedClass] = useState("Class 6 - 10");
  const [subject, setSubject] = useState("Maths");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [freeUsed, setFreeUsed] = useState(false);
  const [showUpi, setShowUpi] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto p-5 md:p-8 space-y-8">
        <header className="flex flex-wrap gap-3 justify-between items-center bg-white rounded-3xl shadow-lg border-2 border-purple-100 px-5 py-4">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">Academy Thunder ⚡</h1>
            <p className="text-slate-500 text-sm">KamaKshi AI Team - 4 AI, 24 Hrs LIVE</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <span className="bg-green-100 text-green-700 font-bold px-4 py-2 rounded-full text-sm">🟢 LIVE NOW - 24 Hrs</span>
            <Link className="font-bold text-purple-600 underline" href="/lead">Join Now</Link>
          </div>
        </header>

        <section className="text-center space-y-2 py-2">
          <h2 className="text-3xl md:text-4xl font-black">Tumhari 24 Hrs AI Team 🤖</h2>
          <p className="text-slate-600 font-medium">Call se leke Class tak - sab AI sambhalega. Koi chutti nahi, koi wait nahi.</p>
          <p className="text-sm font-bold text-purple-600">AshmaKshi → AjaKshi → Achepatan → Antanuvu</p>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {aiTeam.map((ai) => (
            <div key={ai.name} className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-5 flex flex-col gap-3">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${ai.color} flex items-center justify-center text-3xl`}>{ai.emoji}</div>
              <div>
                <h3 className="text-xl font-black">{ai.name}</h3>
                <p className="text-xs font-bold text-purple-600">{ai.role} • 24 Hrs</p>
              </div>
              <p className="text-sm text-slate-600 flex-1">{ai.desc}</p>
              <ul className="text-sm font-bold space-y-1">{ai.points.map((p) => <li key={p}>✅ {p}</li>)}</ul>
              <a href={ai.link} className={`text-center bg-gradient-to-r ${ai.color} text-white font-bold py-3 rounded-xl shadow-lg`}>{ai.cta}</a>
            </div>
          ))}
        </section>

        <section id="ajakshi-plans" className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-5 md:p-6 space-y-4">
          <h2 className="text-2xl font-black">💰 AjaKshi - Tuition Plans + Scan</h2>
          <p className="text-sm text-slate-600">Demo ke baad plan select karo, QR Scan karo, Monthly Tuition start.</p>
          <div className="grid md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <button key={plan.cls} onClick={() => setSelectedClass(plan.cls)} className={`text-left rounded-2xl border-2 p-4 ${selectedClass === plan.cls ? "border-purple-500 bg-purple-50" : "border-purple-100 bg-white"}`}>
                <p className="font-black">{plan.cls}</p>
                <p className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">{plan.price} <span className="text-sm text-slate-500">{plan.per}</span></p>
                <p className="text-sm text-slate-600">{plan.subjects}</p>
                <p className="mt-2 text-xs font-bold text-purple-600">{selectedClass === plan.cls ? "✅ Selected" : "Select karo"}</p>
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-100">
            <div>
              <h3 className="font-black">Scan karke Pay Karo</h3>
              <p className="text-sm text-slate-600">Selected: <b>{selectedClass}</b></p>
              {!showUpi ? (
                <button onClick={() => setShowUpi(true)} className="mt-3 text-sm font-bold text-purple-600 underline">
                  UPI ID chahiye? Yaha click karo
                </button>
              ) : (
                <p className="text-sm mt-3 bg-white border-2 border-purple-100 rounded-xl px-3 py-2">
                  UPI ID: <b>9299908507@ptyes</b>
                </p>
              )}
              <p className="text-xs text-slate-500 mt-2">PhonePe / GPay / Paytm se scan karo. Pay ke baad screenshot WhatsApp pe bhejo, Achepatan connect karega.</p>
              <Link href="/lead" className="inline-block mt-3 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold px-5 py-3 rounded-xl">Join + Pay Confirm Karo →</Link>
            </div>
            <div className="bg-white rounded-2xl border-2 border-purple-200 flex flex-col items-center justify-center p-4 text-center">
              <img src="/qr.png" alt="Scan to Pay" className="w-56 h-56 object-contain rounded-xl" />
              <p className="font-black mt-2">Scan to Pay</p>
              <p className="text-xs text-slate-500">Academy Thunder</p>
            </div>
          </div>
        </section>

        <section id="antanuvu" className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-5 md:p-6 space-y-3">
          <h2 className="text-2xl font-black">💬 Antanuvu - Support Desk</h2>
          <p className="text-sm text-slate-600">Class 1 se 12 tak, koi bhi Subject. 1 Question FREE. Baad me ₹150 / 1 Question / 15 Mins.</p>
          <div className="flex gap-2 flex-wrap">
            <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">1st Question FREE</span>
            <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full text-xs">Baad me ₹150 / Question / 15 Mins</span>
          </div>
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Apna question yaha likho - jaise: Class 8 Maths - Pythagoras Theorem samjhao" rows={3} className="w-full border-2 border-purple-100 rounded-xl px-3 py-2 bg-purple-50/50 outline-none" />
          {!freeUsed ? (
            <button onClick={() => { if (!question.trim()) return alert("Pehle question likho"); setFreeUsed(true); alert("FREE Question bheja gaya! Antanuvu 24 Hrs me jawab dega. Agla question ₹150 ka hoga."); }} className="bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold px-5 py-3 rounded-xl">FREE Question Bhejo →</button>
          ) : (
            <div className="flex flex-wrap gap-2 items-center">
              <p className="text-sm font-bold">FREE khatam ho gaya. Agla Question ₹150 me:</p>
              <Link href="/lead" className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold px-5 py-3 rounded-xl">₹150 Pay Karke Pucho →</Link>
            </div>
          )}
        </section>

        <section id="achepatan" className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-5 md:p-6 space-y-3">
          <h2 className="text-2xl font-black">👨‍🏫 Achepatan - AI Tutor (Sale ke Baad)</h2>
          <p className="text-sm text-slate-600">Sale ke baad Achepatan connect hoga. Subject + Topic select karo, Class book karo.</p>
          <div className="grid md:grid-cols-3 gap-3">
            <label className="block font-bold text-sm">Class<select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="w-full mt-1 border-2 border-purple-100 rounded-xl px-3 py-2 bg-purple-50/50"><option>Class 1 - 5</option><option>Class 6 - 10</option><option>Class 11 - 12</option></select></label>
            <label className="block font-bold text-sm">Subject<select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full mt-1 border-2 border-purple-100 rounded-xl px-3 py-2 bg-purple-50/50"><option>Maths</option><option>Science</option><option>Physics</option><option>Chemistry</option><option>Biology</option><option>English</option><option>Social</option></select></label>
            <label className="block font-bold text-sm">Topic<input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Jaise: Fractions, Light, etc." className="w-full mt-1 border-2 border-purple-100 rounded-xl px-3 py-2 bg-purple-50/50" /></label>
          </div>
          <Link href="/lead" className="inline-block bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold px-5 py-3 rounded-xl">Achepatan se Class Book Karo →</Link>
          <p className="text-xs text-slate-500">Class ke baad bhi koi doubt ho to Antanuvu se puch sakte ho.</p>
        </section>

        <p className="text-center text-sm text-slate-500">Academy Thunder • 4 AI Team • 24 Hrs LIVE • KamaKshiCRM</p>
      </div>
    </main>
  );
}

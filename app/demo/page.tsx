"use client";
import Link from "next/link";

const subjects = [
  { name: "Maths", emoji: "🧮", notes: "Tables, Algebra, Geometry" },
  { name: "Science", emoji: "🔬", notes: "Physics + Chemistry + Biology" },
  { name: "English", emoji: "📖", notes: "Grammar, Stories" },
  { name: "Telugu", emoji: "✍️", notes: "Vyakaranam + Padyalu" },
  { name: "Hindi", emoji: "📚", notes: "Vyakaran + Path" },
  { name: "Social", emoji: "🌍", notes: "History + Geography" },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-sm font-bold">← Back</Link>
          {/* 👇 GEMINI BUTTON - DEMO ME */}
          <a href="https://gemini.google.com" target="_blank" className="bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold px-4 py-2 rounded-full text-sm">✨ Connect Gemini</a>
        </div>

        <div className="bg-white rounded-2xl p-5 mt-3 shadow">
          <p className="text-xs font-bold text-purple-600">DEMO - TUITION 1</p>
          <h1 className="text-3xl font-black">Demo Notes</h1>
          <p className="text-gray-600 text-sm">Abhi Demo dekh rahe ho - Kal Subah Asli Demo isi tarah hoga.</p>
          <p className="bg-green-100 text-green-700 font-bold text-xs px-3 py-2 rounded-full inline-block mt-2">● LIVE - Admin ne Start kiya</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          {subjects.map((s) => (
            <div key={s.name} className="bg-white rounded-2xl p-4 shadow">
              <p className="text-3xl">{s.emoji}</p>
              <p className="font-black">{s.name}</p>
              <p className="text-xs text-gray-500">{s.notes}</p>
              <button className="bg-black text-white text-xs font-bold px-3 py-2 rounded-full mt-2">View Notes →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

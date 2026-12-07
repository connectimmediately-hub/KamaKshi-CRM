"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto">
        {/* 👇 KAL SUBAH 9 AM BANNER */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-2xl p-4 shadow text-center">
          <p className="font-black text-lg">🔔 Kal Subah 9 AM - Demo Hai!</p>
          <p className="text-xs opacity-90">3 Tuitions - Ek ke baad Ek - Demo + Main dono khulenge</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow text-center mt-3">
          <p className="text-xs font-bold text-purple-600 tracking-widest">KAMAKSHI CRM</p>
          <h1 className="text-3xl font-black">Academy Thunder</h1>
          <p className="text-gray-600 text-sm">AI Tools and Tuitions</p>

          {/* DEMO + MAIN BAGAL ME */}
          <div className="flex gap-3 justify-center mt-5">
            <Link href="/demo" className="bg-purple-600 text-white font-bold px-6 py-3 rounded-full flex-1 text-center">▶️ Demo</Link>
            <Link href="/main" className="bg-black text-white font-bold px-6 py-3 rounded-full flex-1 text-center">📚 Main</Link>
          </div>
          <p className="text-xs text-green-600 font-bold mt-2">✅ Admin - connectimmediately@gmail.com - All Time Access</p>
        </div>

        {/* 3 TUITIONS SCHEDULE */}
        <div className="bg-white rounded-2xl p-4 mt-3 shadow">
          <p className="font-bold">Kal - 9 AM Schedule</p>
          <div className="space-y-2 mt-2 text-sm font-bold">
            <p className="bg-purple-100 p-3 rounded-xl">Tuition 1 - 9:00 AM - Maths - Demo</p>
            <p className="bg-blue-100 p-3 rounded-xl">Tuition 2 - Uske Baad - Science - Main</p>
            <p className="bg-yellow-100 p-3 rounded-xl">Tuition 3 - Uske Baad - English - Main</p>
          </div>
          <p className="text-xs text-gray-500 mt-2">Tum START dabaaogi tabhi sabko dikhega. Ek khatam, dusri shuru.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Link href="/leads/new" className="bg-white p-4 rounded-2xl shadow text-center font-bold">+ New Lead</Link>
          <Link href="/dashboard" className="bg-white p-4 rounded-2xl shadow text-center font-bold">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

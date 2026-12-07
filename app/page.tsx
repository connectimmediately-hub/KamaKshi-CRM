"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const CLASS_START_HOUR = 18; // 6 PM
const CLASS_END_HOUR = 19;   // 7 PM
const ADMIN_EMAILS = ["connectimmediately@gmail.com"];

export default function HomePage() {
  const [nowHour, setNowHour] = useState(new Date().getHours());
  // Test ke liye - Abhi tum Admin ho, isliye tumko hamesha dikhega
  const [isAdmin, setIsAdmin] = useState(true); 

  useEffect(() => {
    setNowHour(new Date().getHours());
    const saved = localStorage.getItem("user_email") || "connectimmediately@gmail.com";
    if (ADMIN_EMAILS.includes(saved.toLowerCase())) setIsAdmin(true);
  }, []);

  const isClassTime = nowHour >= CLASS_START_HOUR && nowHour < CLASS_END_HOUR;
  const canSee = isAdmin || isClassTime;

  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <p className="text-xs font-bold text-purple-600 tracking-widest">KAMAKSHI CRM</p>
          <h1 className="text-3xl font-black">Academy Thunder</h1>
          <p className="text-gray-600 text-sm">Class Time: 6 PM - 7 PM</p>

          {/* DEMO + MAIN BAGAL ME */}
          <div className="flex gap-3 justify-center mt-5">
            {canSee ? (
              <>
                <Link href="/demo" className="bg-purple-600 text-white font-bold px-6 py-3 rounded-full flex-1 text-center">▶️ Demo</Link>
                <Link href="/main" className="bg-black text-white font-bold px-6 py-3 rounded-full flex-1 text-center">📚 Main</Link>
              </>
            ) : (
              <div className="bg-yellow-100 rounded-xl p-3 w-full">
                <p className="font-bold text-sm">🔒 Class 6 PM pe khulega</p>
                <p className="text-xs">Abhi Time: {nowHour}:00</p>
              </div>
            )}
          </div>

          {isAdmin && <p className="text-xs text-green-600 font-bold mt-2">✅ Admin Access - connectimmediately@gmail.com - All Time</p>}
          <Link href="/demo" className="inline-block text-xs font-bold text-purple-600 underline mt-2">Admin Test: Demo Abhi Dekho →</Link>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <Link href="/leads/new" className="bg-white p-4 rounded-2xl shadow text-center font-bold">+ New Lead</Link>
          <Link href="/dashboard" className="bg-white p-4 rounded-2xl shadow text-center font-bold">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

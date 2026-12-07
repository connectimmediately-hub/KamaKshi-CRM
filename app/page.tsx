"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// 👇 YAHAN APNA TIME BADLO
const CLASS_START_HOUR = 17; // 5 PM - Class shuru
const CLASS_END_HOUR = 19;   // 7 PM - Class khatam

// 👇 YAHAN TUM DONO KE EMAIL DALO - Inko hamesha dikhega
const ADMIN_EMAILS = ["you@gmail.com", "ashmakshi@gmail.com"];

export default function HomePage() {
  const [currentUserEmail, setCurrentUserEmail] = useState("");
  const [nowHour, setNowHour] = useState(new Date().getHours());

  useEffect(() => {
    // Yaha apna login email aayega - abhi test ke liye khaali hai
    // Agar tum login ho toh ye check karega
    const saved = localStorage.getItem("user_email") || "";
    setCurrentUserEmail(saved);
    setNowHour(new Date().getHours());
  }, []);

  const isAdmin = ADMIN_EMAILS.includes(currentUserEmail.toLowerCase());
  const isClassTime = nowHour >= CLASS_START_HOUR && nowHour < CLASS_END_HOUR;
  const canSee = isAdmin || isClassTime;

  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-5 shadow text-center">
          <p className="text-xs font-bold text-purple-600 tracking-widest">KAMAKSHI CRM</p>
          <h1 className="text-3xl font-black">Academy Thunder</h1>
          <p className="text-gray-600 text-sm mt-1">AI Tools and Tuitions</p>

          {/* 👇 DEMO + MAIN BAGAL ME */}
          <div className="flex gap-3 justify-center mt-5">
            {canSee ? (
              <>
                <Link href="/demo" className="bg-purple-600 text-white font-bold px-6 py-3 rounded-full flex-1 text-center">▶️ Demo</Link>
                <Link href="/main" className="bg-black text-white font-bold px-6 py-3 rounded-full flex-1 text-center">📚 Main</Link>
              </>
            ) : (
              <div className="bg-yellow-100 rounded-xl p-3 w-full">
                <p className="font-bold text-sm">🔒 Class Time pe khulega</p>
                <p className="text-xs text-gray-600">Class: {CLASS_START_HOUR}:00 - {CLASS_END_HOUR}:00 | Abhi Time: {nowHour}:00</p>
                <p className="text-xs mt-1">Tum aur Ashmakshi ko hamesha dikhega.</p>
              </div>
            )}
          </div>

          {isAdmin && <p className="text-xs text-green-600 font-bold mt-2">✅ Admin Access - Tumko All Time dikh raha hai</p>}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <Link href="/leads/new" className="bg-white p-4 rounded-2xl shadow text-center font-bold">+ New Lead</Link>
          <Link href="/leads" className="bg-white p-4 rounded-2xl shadow text-center font-bold">All Leads Dekho</Link>
        </div>

        <div className="bg-white rounded-2xl p-4 mt-4">
          <p className="font-bold">Contact Us</p>
          <p className="text-sm text-gray-500">Koi doubt ho toh yaha se contact karo.</p>
        </div>
      </div>
    </div>
  );
}

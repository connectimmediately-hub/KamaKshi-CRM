"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Lead(){
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 sm:p-6">
      <div className="max-w-md mx-auto">
        <Link href="/" className="font-bold text-purple-600">← KamaKshiCRM</Link>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-6 mt-4">
          <h1 className="text-3xl font-black text-gray-900">Try 4 Games Free</h1>
          <p className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent mt-2">
            Unlock additional games for ₹156 — one-time payment.
          </p>
          <p className="text-slate-600 mt-3">Enjoy online games with family and friends. Try four games without payment, then choose whether to unlock more.</p>

          <button className="w-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold py-3 rounded-xl mt-5 shadow-lg">Play 4 Free Games 🎮</button>

          <h2 className="text-xl font-black mt-6">Request games details</h2>
          <p className="text-sm text-slate-500 mt-1">This enquiry form is for adults aged 18 or older. Please provide your own contact details, not a child&apos;s. You can try the free games without completing this form.</p>

          <label className="block font-bold mt-5 mb-1">Your name *</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your name" className="w-full border-2 border-purple-100 rounded-xl px-3 py-3 bg-purple-50/50 outline-none focus:border-purple-400" />

          <label className="block font-bold mt-4 mb-1">Phone Number *</label>
          <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Enter phone number" className="w-full border-2 border-purple-100 rounded-xl px-3 py-3 bg-purple-50/50 outline-none focus:border-purple-400" />

          <label className="block font-bold mt-4 mb-1">Message</label>
          <textarea value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Which games do you want?" className="w-full border-2 border-purple-100 rounded-xl px-3 py-3 bg-purple-50/50 outline-none focus:border-purple-400 h-20" />

          <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-xl mt-5 shadow-lg">Submit Request →</button>
          <p className="text-center text-xs text-slate-400 mt-3">We will contact you soon ✨</p>
        </div>
      </div>
    </main>
  );
}

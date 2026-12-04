"use client";
import Link from 'next/link';
import { useState } from 'react';
import { createClient } from "@/utils/supabase/client";

export default function Home(){
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function forgotPassword() {
    if (!email) { setMsg("Pehle Email likho, phir Forgot Password dabao."); return; }
    const sb = createClient();
    const { error } = await sb.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) setMsg(error.message);
    else setMsg("Reset link email pe bhej diya hai. Inbox / Spam check karo.");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto p-6 sm:p-8">
        <nav className="flex justify-between items-center bg-white rounded-2xl shadow-md px-5 py-3 border border-purple-100">
          <strong className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">KamaKshiCRM ✨</strong>
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-4 py-2 rounded-full" onClick={() => setShowLogin(true)}>CRM login →</button>
        </nav>

        <section className="py-10 text-center">
          <span className="bg-yellow-300 text-black text-xs font-bold px-3 py-1.5 rounded-full">🎓 1st to 12th Std Admissions OPEN</span>
          {/* TITLE CHANGED HERE */}
          <h1 className="text-4xl sm:text-5xl font-black mt-5 leading-tight text-gray-900">
            AI Tools and Tuitions<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">an Education Learning</span>
          </h1>
          <p className="text-lg text-slate-600 mt-4 mb-8">A simple CRM for consent-based lead capture and sales follow-up.</p>
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            <Link className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold px-6 py-3 rounded-full shadow-lg" href="/lead">Contact us 📞</Link>
            <button className="bg-white border-2 border-purple-200 font-bold px-6 py-3 rounded-full" onClick={() => setShowLogin(true)}>Open dashboard</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-purple-100">
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80" alt="Tuitions and Education" className="w-full h-56 object-cover" />
              <div className="p-5"><span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">📚 TUITIONS</span><h3 className="text-xl font-bold mt-3">Tuitions and Education</h3><p className="text-sm text-slate-500 mt-1">1st to 12th Std - All Subjects</p></div>
            </div>
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-pink-100">
              <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" alt="AI Tutorials" className="w-full h-56 object-cover" />
              <div className="p-5"><span className="bg-pink-100 text-pink-700 text-xs font-bold px-3 py-1 rounded-full">🤖 AI TUTORIALS</span><h3 className="text-xl font-bold mt-3">AI Tutorials</h3><p className="text-sm text-slate-500 mt-1">Learn AI Tools, ChatGPT, Coding</p></div>
            </div>
          </div>
        </section>
      </div>

      {showLogin && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setShowLogin(false)}>
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border-2 border-purple-100" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-black">CRM sign in 👋</h2>
              <button className="bg-gray-100 w-8 h-8 rounded-full" onClick={() => setShowLogin(false)}>✕</button>
            </div>
            <p className="text-slate-600 mb-4">Welcome back.</p>
            <input className="w-full border-2 border-purple-100 rounded-xl px-3 py-3 mb-3 bg-purple-50/50 outline-none" placeholder="📧 Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" className="w-full border-2 border-purple-100 rounded-xl px-3 py-3 mb-4 bg-purple-50/50 outline-none" placeholder="🔒 Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Link href="/login" className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold py-3 rounded-xl w-full text-center block">Continue →</Link>
            {msg && <p className="text-sm bg-amber-50 border border-amber-200 p-3 rounded-xl mt-3">{msg}</p>}
            <div className="flex justify-between mt-4">
              <Link href="/login" className="text-sm font-bold text-purple-600">Create an account</Link>
              <button onClick={forgotPassword} className="text-sm font-bold text-pink-600 underline">Forgot Password?</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

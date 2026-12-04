"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Home(){
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main className="max-w-4xl mx-auto p-8">
      <nav className="flex justify-between items-center">
        <strong className="text-2xl text-teal-700">KamaKshiCRM</strong>
        <button className="link" onClick={() => setShowLogin(true)}>CRM login</button>
      </nav>

      <section className="py-12">
        <h1 className="text-5xl font-bold mb-5">AI Tools and Education Tuitions and Learning</h1>
        <p className="text-xl text-slate-600 mb-8">A simple CRM for consent-based lead capture and sales follow-up.</p>

        <div className="flex gap-3 mb-8">
          <Link className="btn" href="/lead">Contact us</Link>
          <button className="border rounded-lg px-4 py-2" onClick={() => setShowLogin(true)}>Open dashboard</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src="/tuitions-education.jpg" alt="Tuitions and Education" className="w-full rounded-xl" />
          <img src="/ai-tutorials.jpg" alt="AI Tutorials" className="w-full rounded-xl" />
        </div>
      </section>

      {showLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setShowLogin(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">CRM sign in</h2>
              <button onClick={() => setShowLogin(false)}>✕</button>
            </div>
            <p className="text-slate-600 mb-4">Welcome back.</p>
            <input className="w-full border rounded-lg px-3 py-2 mb-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" className="w-full border rounded-lg px-3 py-2 mb-4" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Link href="/dashboard" className="btn w-full text-center block">Continue</Link>
            <p className="text-center text-sm mt-3"><Link href="/forgot-password" className="text-teal-700">Forgot password?</Link></p>
          </div>
        </div>
      )}
    </main>
  );
}

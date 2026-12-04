"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function ForgotPassword(){
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <main className="max-w-md mx-auto p-8">
      <Link href="/" className="link">← Home</Link>
      <h1 className="text-3xl font-bold mt-6 mb-2">Forgot password?</h1>
      <p className="text-slate-600 mb-6">Apna email daalo, hum reset link bhej denge.</p>

      {sent ? (
        <div className="border rounded-xl p-4 bg-green-50">
          <p className="font-bold">Check your email!</p>
          <p className="text-slate-600 text-sm mt-1">Agar {email} se account hai to reset link bhej diya hai.</p>
          <Link href="/" className="btn w-full text-center block mt-4">Back to Home</Link>
        </div>
      ) : (
        <>
          <input
            className="w-full border rounded-lg px-3 py-2 mb-4"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn w-full" onClick={() => { if(email) setSent(true) }}>
            Send reset link
          </button>
          <p className="text-center text-sm mt-3">
            <Link href="/" className="text-teal-700">Back to login</Link>
          </p>
        </>
      )}
    </main>
  );
}

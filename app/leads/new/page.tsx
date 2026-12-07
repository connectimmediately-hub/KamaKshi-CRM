"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

export default function NewLead() {
  const sb = createClient();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  async function save() {
    if (!name.trim()) { setMsg("Name likho pehle"); return; }
    setMsg("Saving...");
    const { error } = await sb.from("leads").insert({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
    if (error) setMsg("Error: " + error.message);
    else {
      setMsg("✅ Lead Saved! Ab All Leads me dikhega.");
      setName(""); setPhone(""); setEmail("");
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8D6] p-4">
      <div className="max-w-md mx-auto">
        <Link href="/dashboard" className="text-sm font-bold">← Back to Dashboard</Link>
        <h1 className="text-2xl font-black mt-4">New Lead - Join Now</h1>
        <div className="bg-white p-4 rounded-2xl shadow mt-4 space-y-3">
          <input className="w-full border p-3 rounded-xl" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="w-full border p-3 rounded-xl" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input className="w-full border p-3 rounded-xl" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button onClick={save} className="w-full bg-purple-600 text-white font-bold p-3 rounded-xl">Save Lead</button>
          {msg && <p className="text-sm text-center">{msg}</p>}
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewLeadPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [std, setStd] = useState("6th");
  const [subject, setSubject] = useState("Maths");
  const [note, setNote] = useState("");

  const saveLead = () => {
    if (!name || !phone) { alert("Naam aur Phone bharo"); return; }
    const old = JSON.parse(localStorage.getItem("leads") || "[]");
    old.push({ name, phone, std, subject, note, date: new Date().toLocaleString() });
    localStorage.setItem("leads", JSON.stringify(old));
    alert("Lead Save ho gaya ✅");
    router.push("/leads");
  };

  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl p-5 shadow">
        <Link href="/dashboard" className="text-sm font-bold">← Back</Link>
        <h1 className="text-2xl font-black mt-2">+ New Lead - Form Bharo</h1>
        <p className="text-sm text-gray-500">Naye bacche ka admission form</p>

        <label className="block font-bold text-sm mt-4">Bacche ka Naam *</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Ex: Ashmakshi" className="w-full border rounded-xl p-3 mt-1" />

        <label className="block font-bold text-sm mt-3">Phone Number *</label>
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Ex: 9876543210" className="w-full border rounded-xl p-3 mt-1" />

        <label className="block font-bold text-sm mt-3">Class</label>
        <select value={std} onChange={(e)=>setStd(e.target.value)} className="w-full border rounded-xl p-3 mt-1">
          <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th</option>
          <option>6th</option><option>7th</option><option>8th</option><option>9th</option><option>10th</option>
          <option>11th</option><option>12th</option>
        </select>

        <label className="block font-bold text-sm mt-3">Subject</label>
        <select value={subject} onChange={(e)=>setSubject(e.target.value)} className="w-full border rounded-xl p-3 mt-1">
          <option>Maths</option><option>Science</option><option>English</option><option>Telugu</option><option>Hindi</option><option>Social</option><option>All Subjects</option>
        </select>

        <label className="block font-bold text-sm mt-3">Note</label>
        <input value={note} onChange={(e)=>setNote(e.target.value)} placeholder="Ex: Kal 9 AM Demo aayega" className="w-full border rounded-xl p-3 mt-1" />

        <button onClick={saveLead} className="w-full bg-purple-600 text-white font-bold py-3 rounded-full mt-5">Save Lead ✅</button>
        <Link href="/leads" className="block text-center text-sm font-bold text-purple-600 mt-3">All Leads Dekho →</Link>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";

type Item = { id: number; type: string; title: string; detail: string; fileName?: string };

export default function ChatMeetings() {
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [type, setType] = useState("Conversation");
  const [fileName, setFileName] = useState("");

  function addItem() {
    if (!title.trim()) return alert("Title likho pehle");
    setItems([{ id: Date.now(), type, title, detail, fileName }, ...items]);
    setTitle(""); setDetail(""); setFileName("");
  }

  return (
    <div className="min-h-screen bg-[#EDEBFF] p-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="text-sm font-bold">← Back to Dashboard</Link>
        <p className="text-xs tracking-widest text-purple-600 font-bold mt-4">KEEP THE CONVERSATION GOING</p>
        <h1 className="text-3xl font-black">People, not just leads.</h1>
        <p className="text-gray-600 mt-1">Private customer conversations and online meeting invitations, together.</p>

        {/* UPLOAD / ADD BOX */}
        <div className="bg-white rounded-2xl p-4 shadow mt-5 space-y-3">
          <h2 className="font-bold">+ Add New - Conversation / Enquiry / Meeting / Document / Video</h2>

          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border p-3 rounded-xl">
            <option>Conversation</option>
            <option>Enquiry Form</option>
            <option>Latest Meeting</option>
            <option>Document</option>
            <option>Video</option>
          </select>

          <input className="w-full border p-3 rounded-xl" placeholder="Title - e.g. Meeting with Ramesh, Enquiry from Priya" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea className="w-full border p-3 rounded-xl" placeholder="Detail - kya baat hui? Kab meeting hai? Link kya hai?" value={detail} onChange={(e) => setDetail(e.target.value)} />

          <label className="block border border-dashed p-3 rounded-xl text-center text-sm cursor-pointer">
            {fileName ? `📎 ${fileName}` : "📎 Document / Video Upload karo - Click here"}
            <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
          </label>

          <button onClick={addItem} className="w-full bg-purple-600 text-white font-bold p-3 rounded-xl">Save to Chat & Meetings</button>
        </div>

        {/* LIST */}
        <h2 className="font-bold mt-6">Conversations ({items.length})</h2>
        <div className="space-y-3 mt-3">
          {items.length === 0 && (
            <div className="bg-white rounded-2xl p-8 text-center">
              <p className="text-xl font-bold">Every connection starts with a hello.</p>
              <p className="text-sm text-gray-500">Upar se add karo, yaha list me aa jayega.</p>
            </div>
          )}
          {items.map((it) => (
            <div key={it.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-full">{it.type}</span>
              <p className="font-bold mt-2">{it.title}</p>
              {it.detail && <p className="text-sm text-gray-600">{it.detail}</p>}
              {it.fileName && <p className="text-sm text-blue-600 mt-1">📎 {it.fileName}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

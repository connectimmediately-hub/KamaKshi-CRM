"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewLeadPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      if (res.ok) {
        router.push("/leads");
      } else {
        alert("Save nahi hua, fir se try karo");
      }
    } catch (err) {
      alert("Error aa gaya");
    }
    setLoading(false);
  }

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
      <h1>New Lead</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: 12 }} />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ padding: 12 }} />
        <button type="submit" disabled={loading} style={{ padding: 12, background: "black", color: "white" }}>
          {loading ? "Saving..." : "Save Lead"}
        </button>
      </form>
    </div>
  );
}

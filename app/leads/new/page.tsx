"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function NewLeadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    source: "",
    status: "New",
    notes: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("leads").insert([form]);
    setLoading(false);
    if (error) {
      alert("Error: " + error.message);
    } else {
      router.push("/leads");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h1>New Lead</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="source" placeholder="Source" value={form.source} onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          <option>New</option>
          <option>Contacted</option>
          <option>Interested</option>
          <option>Closed</option>
        </select>
        <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Lead"}
        </button>
      </form>
    </div>
  );
}

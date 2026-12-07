"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Lead = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  score?: number | null;
  created_at?: string;
};

export default function AllLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leads")
      .then((r) => r.json())
      .then((d) => {
        setLeads(d.leads || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-6 text-center">Loading leads...</p>;

  return (
    <div className="min-h-screen bg-[#EDEBFF] p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-black text-center">All Leads ({leads.length})</h1>
        <Link href="/dashboard" className="block text-center text-sm font-bold mt-1">
          ← Back to Dashboard
        </Link>

        <div className="space-y-3 mt-4">
          {leads.map((l) => (
            <div key={l.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-start gap-2">
                <p className="font-bold text-[16px]">{l.name || "No Name"}</p>
                {l.score != null && (
                  <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap">
                    Score: {l.score}
                  </span>
                )}
              </div>
              {l.email && <p className="text-sm text-gray-600 mt-1 break-all">{l.email}</p>}
              {l.phone && <p className="text-sm text-gray-600">{l.phone}</p>}
              {l.created_at && (
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(l.created_at).toLocaleDateString("en-IN")}
                </p>
              )}
            </div>
          ))}
        </div>

        {leads.length === 0 && (
          <p className="text-center mt-10 text-gray-500">No leads yet. New Lead se add karo.</p>
        )}
      </div>
    </div>
  );
}

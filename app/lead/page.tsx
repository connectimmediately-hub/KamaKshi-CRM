import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

export default async function LeadsPage() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');

  const email = user.email || '';
  const phone = (user.user_metadata as any)?.phone || (user.user_metadata as any)?.phone_whatsapp || '';

  const isAllowed =
    email === 'connectimmediately@gmail.com' ||
    phone === '+919492667641' ||
    phone === '9492667641';

  if (!isAllowed) {
    return (
      <main style={{ padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
        <h1>Not Allowed</h1>
        <p>Sirf Admin dekh sakta hai.</p>
        <a href="/dashboard">← Back to Dashboard</a>
      </main>
    );
  }

  const { data: leads } = await sb
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <a href="/dashboard" style={{ fontWeight: 700, color: "#7c3aed", textDecoration: "none" }}>← Dashboard</a>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginTop: 10 }}>All Leads ({leads?.length || 0})</h1>

      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        {(leads || []).map((lead: any) => {
          const rawPhone = (lead.phone_whatsapp || "").replace(/\D/g, "").replace(/^91/, "");
          const waLink = `https://wa.me/91${rawPhone}`;
          const telLink = `tel:+91${rawPhone}`;

          return (
            <div key={lead.id} style={{ background: "white", border: "2px solid #e9d5ff", borderRadius: 16, padding: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 18 }}>{lead.full_name}</div>
              <div style={{ color: "#666", fontSize: 14 }}>{lead.email} • Score: {lead.lead_score} • {lead.tier}</div>
              <div style={{ color: "#666", fontSize: 14, marginTop: 4 }}>{lead.message || lead.ai_summary || ""}</div>

              {/* CONTACT NUMBERS CONNECTED */}
              <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                <a href={waLink} target="_blank" style={{ background: "#25D366", color: "white", padding: "8px 14px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
                  WhatsApp: {lead.phone_whatsapp || "No Number"}
                </a>
                <a href={telLink} style={{ background: "#7c3aed", color: "white", padding: "8px 14px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
                  📞 Call
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

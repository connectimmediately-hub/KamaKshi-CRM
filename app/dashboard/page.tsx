import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

export default async function Page() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');

  const email = user.email || '';
  const phone = (user.user_metadata as any)?.phone || (user.user_metadata as any)?.phone_whatsapp || '';

  // SIRF ADMIN + 9492667641 KO ALL LEADS DIKHEGA
  const isAllowed =
    email === 'connectimmediately@gmail.com' ||
    phone === '+919492667641' ||
    phone === '9492667641';

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 800, margin: "0 auto", minHeight: "100vh", background: "linear-gradient(135deg, #fef9c3 0%, #fefce8 50%, #dcfce7 100%)" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Academy Thunder ⚡</h1>
      <p>Welcome: {email}</p>
      <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
        
        {/* 💛💚 STUDIO BUTTON - NAYA */}
        <a href="/studio" style={{ display: "block", padding: 20, background: "linear-gradient(90deg, #facc15 0%, #22c55e 100%)", color: "white", borderRadius: 16, fontWeight: 800, textDecoration: "none", fontSize: 18, boxShadow: "0 10px 25px rgba(34,197,94,0.3)" }}>
          🎨 Studio - Apni Website Banao <span style={{ background: "white", color: "#15803d", fontSize: 11, padding: "3px 8px", borderRadius: 20, marginLeft: 8 }}>NEW</span>
        </a>

        <a href="/ai-team" style={{ display: "block", padding: 20, background: "#7c3aed", color: "white", borderRadius: 16, fontWeight: 700, textDecoration: "none" }}>AI Team - 24 Hrs LIVE</a>
        <a href="/lead" style={{ display: "block", padding: 20, background: "white", border: "2px solid #e9d5ff", borderRadius: 16, fontWeight: 700, textDecoration: "none", color: "#333" }}>New Lead - Join Now</a>

        {isAllowed && (
          <a href="/leads" style={{ display: "block", padding: 20, background: "white", border: "2px solid #e9d5ff", borderRadius: 16, fontWeight: 700, textDecoration: "none", color: "#333" }}>All Leads Dekho</a>
        )}
      </div>
    </main>
  );
}

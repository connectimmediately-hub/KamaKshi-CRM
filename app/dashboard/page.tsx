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
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Academy Thunder ⚡</h1>
      <p>Welcome: {email}</p>
      <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
        <a href="/ai-team" style={{ display: "block", padding: 20, background: "#7c3aed", color: "white", borderRadius: 16, fontWeight: 700, textDecoration: "none" }}>AI Team - 24 Hrs LIVE</a>
        <a href="/lead" style={{ display: "block", padding: 20, background: "white", border: "2px solid #e9d5ff", borderRadius: 16, fontWeight: 700, textDecoration: "none", color: "#333" }}>New Lead - Join Now</a>

        {isAllowed && (
          <a href="/leads" style={{ display: "block", padding: 20, background: "white", border: "2px solid #e9d5ff", borderRadius: 16, fontWeight: 700, textDecoration: "none", color: "#333" }}>All Leads Dekho</a>
        )}
      </div>
    </main>
  );
}

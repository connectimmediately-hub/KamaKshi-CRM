import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import Dashboard from '@/components/Dashboard';
import Link from 'next/link';

export default async function Page() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* TOP BAR - Website Studio + AI Team */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-4">
        <header className="flex flex-wrap gap-3 justify-between items-center bg-white rounded-3xl shadow-lg border-2 border-purple-100 px-5 py-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              KamaKshi CRM ⚡
            </h1>
            <p className="text-slate-500 text-sm">Logged in: {user.email || ''}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Link href="/ai-team" className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg text-sm">
              🤖 AI Team - 24 Hrs
            </Link>
            <Link href="/studio" className="bg-white border-2 border-purple-200 text-purple-700 font-bold px-4 py-2.5 rounded-xl text-sm">
              🎨 Website Studio
            </Link>
            <Link href="/lead" className="bg-green-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm">
              + New Lead
            </Link>
          </div>
        </header>

        {/* AI TEAM BANNER - 4 AI */}
        <section className="bg-white rounded-3xl shadow-xl border-2 border-purple-100 p-5 space-y-3">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h2 className="text-xl font-black">Academy Thunder - 4 AI Team 🟢 LIVE - 24 Hrs</h2>
            <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">🟢 LIVE NOW</span>
          </div>
          <p className="text-sm text-slate-600">AshmaKshi (Caller) → AjaKshi (Sales + Scan) → Achepatan (Tutor) → Antanuvu (Support - 1 Free + ₹150)</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Link href="/ai-team" className="bg-indigo-50 border-2 border-indigo-100 rounded-2xl p-3">
              <p className="text-2xl">📞</p>
              <p className="font-black text-sm">AshmaKshi</p>
              <p className="text-xs text-slate-500">AI Caller - 24 Hrs</p>
            </Link>
            <Link href="/ai-team#ajakshi-plans" className="bg-purple-50 border-2 border-purple-100 rounded-2xl p-3">
              <p className="text-2xl">💰</p>
              <p className="font-black text-sm">AjaKshi</p>
              <p className="text-xs text-slate-500">Sales + Demo + Scan</p>
            </Link>
            <Link href="/ai-team#achepatan" className="bg-green-50 border-2 border-green-100 rounded-2xl p-3">
              <p className="text-2xl">👨‍🏫</p>
              <p className="font-black text-sm">Achepatan</p>
              <p className="text-xs text-slate-500">AI Tutor - Class Lega</p>
            </Link>
            <Link href="/ai-team#antanuvu" className="bg-orange-50 border-2 border-orange-100 rounded-2xl p-3">
              <p className="text-2xl">💬</p>
              <p className="font-black text-sm">Antanuvu</p>
              <p className="text-xs text-slate-500">1 Free + ₹150 / Q</p>
            </Link>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Link href="/ai-team" className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-bold px-5 py-3 rounded-xl text-sm">AI Team Page Khollo →</Link>
            <Link href="/studio" className="bg-white border-2 border-purple-200 text-purple-700 font-bold px-5 py-3 rounded-xl text-sm">Website Studio me Edit Karo</Link>
          </div>
        </section>

        {/* TUMHARA PURANA DASHBOARD - CRM */}
        <Dashboard email={user.email || ''} />
      </div>
    </main>
  );
}

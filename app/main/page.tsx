import AshmaKshiTalk from "../components/AshmaKshiTalk"
  import Link from "next/link";
export default function MainPage() {
  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-sm font-bold">← Back</Link>
          {/* 👇 GEMINI BUTTON - MAIN ME BHI */}
          <Link href="/ai-team" className="bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold px-4 py-2 rounded-full text-sm">✨ Connect Gemini</Link>
        </div><AshmaKshiTalk />
        <div className="bg-white rounded-2xl p-5 mt-3 shadow">
          <p className="text-xs font-bold text-purple-600">MAIN CLASS</p>
          <h1 className="text-3xl font-black">Main Notes</h1>
          <p className="text-gray-600 text-sm">Ye Main wala page hai.</p>
          <div className="mt-4 space-y-2">
            <p className="bg-purple-100 p-3 rounded-xl font-bold text-sm">Tuition 1 - Maths - 6 PM</p>
            <p className="bg-blue-100 p-3 rounded-xl font-bold text-sm">Tuition 2 - Science - Uske baad</p>
            <p className="bg-yellow-100 p-3 rounded-xl font-bold text-sm">Tuition 3 - English - Uske baad</p>
          </div>
          <p className="text-xs text-gray-500 mt-3">Ek Tuition khatam hote hi dusri shuru hogi - Tum START dabaaogi tabhi sabko dikhegi.</p>
        </div>
      </div>
    </div>
  );
}

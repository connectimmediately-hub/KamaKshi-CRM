import Link from "next/link";
export default function MainPage() {
  return (
    <div className="min-h-screen bg-[#F3F0FF] p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-5 shadow">
        <Link href="/" className="text-sm font-bold">← Back</Link>
        <h1 className="text-3xl font-black mt-2">📚 Main Class - Notes</h1>
        <p className="text-gray-600 text-sm">Ye Main wala page hai. Sirf Class Time (6-7 PM) me sabko dikhega, tumko aur Ashmakshi ko hamesha.</p>
        <p className="bg-purple-100 p-3 rounded-xl mt-4 font-bold text-sm">Aaj ki Class: 6 PM - Maths - Chapter 1</p>
      </div>
    </div>
  );
}

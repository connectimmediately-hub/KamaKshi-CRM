import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Studio from "@/components/Studio";

export default async function Page() {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-yellow-100 to-green-200">
      {/* 💛💚 YELLOW - GREEN HEADER */}
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-400 to-green-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white drop-shadow">
              KamaKshi Studio 🎨
            </h1>
            <p className="text-white/90 text-sm font-medium">Apni Website banao - Yellow & Green Style me</p>
          </div>
          <div className="hidden md:block bg-white text-green-700 font-bold px-4 py-2 rounded-full text-sm shadow">
            💛 {user.email || ""}
          </div>
        </div>
      </div>

      {/* Studio ka asli content - White Card me */}
      <div className="max-w-7xl mx-auto p-4">
        <div className="bg-white border-2 border-yellow-300 rounded-3xl shadow-xl overflow-hidden">
          <Studio userId={user.id} email={user.email || ""} />
        </div>
      </div>
    </div>
  );
}

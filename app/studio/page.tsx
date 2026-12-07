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
    <div className="w-full min-h-screen bg-white overflow-x-hidden lg:pl-[280px]">
      <Studio userId={user.id} email={user.email || ""} />
    </div>
  );
}

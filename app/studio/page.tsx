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
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
      <Studio userId={user.id} email={user.email || ""} />
    </div>
  );
}

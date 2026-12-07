// ===== ALL LEADS - SIRF connectimmediately@gmail.com KE LIYE =====
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(req: NextRequest) {
  const supabaseAuth = await createClient();
  const {
    data: { user },
  } = await supabaseAuth.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const email = user.email || "";
  const phone =
    (user.user_metadata as any)?.phone ||
    (user.user_metadata as any)?.phone_whatsapp ||
    "";

  // SIRF ADMIN + 9492667641 KO ALL LEADS DIKHEGA
  const isAllowed =
    email === "connectimmediately@gmail.com" ||
    phone === "+919492667641" ||
    phone === "9492667641";

  if (!isAllowed) {
    return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  }

  // All Leads nikalo - naye pehle
  const { data, error } = await supabaseAuth
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ leads: data || [] });
}

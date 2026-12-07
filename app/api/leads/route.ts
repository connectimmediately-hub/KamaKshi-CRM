// ===== ALL LEADS - SIRF connectimmediately@gmail.com KE LIYE =====
export async function GET(req: NextRequest) {
  const { createClient } = await import("@/utils/supabase/server");
  const supabaseAuth = await createClient();
  const { data: { user } } = await supabaseAuth.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Login karo pehle" }, { status: 401 });
  }

  if (user.email !== "connectimmediately@gmail.com") {
    return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ leads: data });
}

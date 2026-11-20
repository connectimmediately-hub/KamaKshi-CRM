// Fetch unemailed rows (null emailed_at) first
const { data, error } = await supabase
  .from("leads")
  .select("email, emailed_at")
  .eq("owner_id", OWNER_ID)
  .order("emailed_at", { ascending: true, nullsFirst: true });

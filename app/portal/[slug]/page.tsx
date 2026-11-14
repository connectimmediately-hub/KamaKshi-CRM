import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import CustomerPortal from "@/components/CustomerPortal";
export const dynamic = "force-dynamic";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sb = await createClient();
  const { data, error } = await sb
    .from("crm_publications")
    .select("id,slug,title")
    .eq("slug", slug)
    .maybeSingle();
  if (error)
    return (
      <main className="card max-w-xl mx-auto mt-20">
        Customer room temporarily unavailable.
      </main>
    );
  if (!data) notFound();
  return <CustomerPortal site={data} />;
}

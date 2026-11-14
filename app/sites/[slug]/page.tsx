import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import SiteCanvas from "@/components/SiteCanvas";
import { Publication } from "@/lib/studio";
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
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error)
    return (
      <main className="card max-w-xl mx-auto mt-20">
        <h1>Website temporarily unavailable</h1>
        <p>Please try again later.</p>
      </main>
    );
  if (!data) notFound();
  return <SiteCanvas site={data as Publication} />;
}

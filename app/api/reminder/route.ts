import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

const resend = new Resend(process.env.RESEND_API_KEY);
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!);

export async function GET() {
  const { data: leads, error } = await supabase.from('leads').select('email, name');
  if (error) return Response.json({ error: error.message }, { status: 500 });

  let sent = 0;
  for (const lead of leads || []) {
    if (!lead.email) continue;
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: lead.email,
      subject: 'Reminder from Your Business',
      html: `<p>Hi ${lead.name || ''},<br><br>This is a friendly reminder from us. Let us know if you need anything!</p>`
    });
    sent++;
  }
  return Response.json({ success: true, sent, total: leads?.length || 0 });
}

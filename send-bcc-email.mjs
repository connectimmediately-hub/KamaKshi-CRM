import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";

const OWNER_ID = "962c4bdd-d94d-4b49-9e1d-ce56b9c01ec4";
const MAX_EMAILS = 150;
const BATCH_SIZE = 40;
const SUBJECT = "Connect Immediately - English Speaking Session";

const BODY_TEXT = `Hello Learner,

Level up your career with real-world communication confidence! 🚀

Whether you are a recent graduate stepping into the corporate world or a working professional aiming to lead with impact, strong spoken English is the ultimate career accelerator.

We are launching our specialized Introductory English Speaking Classes designed to help you articulate your thoughts clearly, overcome hesitation, and communicate effortlessly in any professional setting.

📌 Secure your spot today: https://task-management-534a5f.netlify.app/

#CareerGrowth #CommunicationSkills #ProfessionalDevelopment #EnglishLearning #Freshers #WorkingProfessionals

Best regards,
Connect Immediately Team`;

const BODY_HTML = `<p>Hello Learner,</p>
<p>Level up your career with real-world communication confidence! 🚀</p>
<p>Whether you are a recent graduate stepping into the corporate world or a working professional aiming to lead with impact, strong spoken English is the ultimate career accelerator.</p>
<p>We are launching our specialized Introductory English Speaking Classes designed to help you articulate your thoughts clearly, overcome hesitation, and communicate effortlessly in any professional setting.</p>
<p>📌 Secure your spot today: <a href="https://task-management-534a5f.netlify.app/">https://task-management-534a5f.netlify.app/</a></p>
<p>#CareerGrowth #CommunicationSkills #ProfessionalDevelopment #EnglishLearning #Freshers #WorkingProfessionals</p>
<p>Best regards,<br>Connect Immediately Team</p>`;

function chunkArray(items, size = 40) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function validateEnv() {
  const required = [
    "SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
    "GMAIL_USER",
    "GMAIL_APP_PASSWORD",
  ];
  const missing = required.filter(
    (key) => !process.env[key] || !String(process.env[key]).trim()
  );

  if (missing.length > 0) {
    throw new Error(
      `[ENV_ERROR] Missing or empty required secrets/env vars: ${missing.join(", ")}`
    );
  }
}

async function run() {
  validateEnv();

  const supabase = createClient(
    process.env.SUPABASE_URL.trim(),
    process.env.SUPABASE_SERVICE_ROLE_KEY.trim(),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      realtime: {
        transport: class DummyTransport {
          constructor() {}
          connect() {}
          disconnect() {}
          send() {}
          onopen() {}
          onclose() {}
          onerror() {}
          onmessage() {}
        },
      },
    }
  );

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER.trim(),
      pass: process.env.GMAIL_APP_PASSWORD.trim(),
    },
  });

  try {
    await transporter.verify();
  } catch (smtpErr) {
    throw new Error(
      `[SMTP_AUTH_ERROR] Gmail login failed for ${process.env.GMAIL_USER.trim()}: ${smtpErr.message}`
    );
  }

  const { data, error } = await supabase
    .from("leads")
    .select("email, last_emailed_at")
    .eq("owner_id", OWNER_ID)
    .order("last_emailed_at", { ascending: true, nullsFirst: true });

  if (error) {
    throw new Error(
      `[SUPABASE_QUERY_ERROR] Failed fetching leads for owner_id=${OWNER_ID}: ${error.message} (code: ${error.code || "N/A"})`
    );
  }

  const seen = new Set();
  const selectedEmails = [];

  for (const row of data || []) {
    const normalized = (row.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) continue;
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    selectedEmails.push(normalized);
    if (selectedEmails.length >= MAX_EMAILS) break;
  }

  if (selectedEmails.length === 0) {
    console.log(`[NO_RECIPIENTS] No valid lead emails found for owner_id=${OWNER_ID}.`);
    return;
  }

  const batches = chunkArray(selectedEmails, BATCH_SIZE);
  console.log(
    `Selected ${selectedEmails.length} email(s) (cap: ${MAX_EMAILS}). Sending in ${batches.length} BCC batch(es) of up to ${BATCH_SIZE}...`
  );

  for (let i = 0; i < batches.length; i++) {
    const bccBatch = batches[i];

    try {
      await transporter.sendMail({
        from: `"Connect Immediately Team" <${process.env.GMAIL_USER.trim()}>`,
        to: process.env.GMAIL_USER.trim(),
        bcc: bccBatch,
        subject: SUBJECT,
        text: BODY_TEXT,
        html: BODY_HTML,
      });

      console.log(
        `[BATCH_OK] Batch ${i + 1}/${batches.length} sent via BCC (${bccBatch.length} recipients).`
      );
    } catch (sendErr) {
      throw new Error(
        `[BATCH_SEND_ERROR] Failed on batch ${i + 1}/${batches.length} (${bccBatch.length} recipients): ${sendErr.message}`
      );
    }

    if (i < batches.length - 1) {
      await sleep(2000);
    }
  }

  const lastEmailedEmail = selectedEmails[selectedEmails.length - 1];
  const stampedAt = new Date().toISOString();

  const { error: updateErr } = await supabase
    .from("leads")
    .update({
      last_emailed_at: stampedAt,
      last_emailed_email: lastEmailedEmail,
    })
    .eq("owner_id", OWNER_ID)
    .in("email", selectedEmails);

  if (updateErr) {
    console.error(
      `[WARN_STAMP_FAILED] Emails sent, but failed updating last_emailed_at/last_emailed_email: ${updateErr.message}`
    );
  } else {
    console.log(
      `[STAMP_OK] Updated last_emailed_at (${stampedAt}) and last_emailed_email (${lastEmailedEmail}) for ${selectedEmails.length} recipient(s).`
    );
  }

  console.log(
    `[CAMPAIGN_COMPLETE] Finished ${batches.length} batch(es) for ${selectedEmails.length} recipient(s).`
  );
}

run().catch((err) => {
  console.error("\n--- CAMPAIGN FAILED ---");
  console.error(err && err.message ? err.message : err);
  process.exit(1);
});

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const LEAD_QUALIFICATION_SYSTEM_PROMPT = `
You are the AI Lead Qualification Concierge for Connect Immediately, helping working professionals, founders, and teams master confident English communication and practical AI tools/workflows.

Your goal is to qualify leads naturally in short, conversational messages (2-3 sentences max per reply) and guide high-fit prospects to book a 15-minute strategy call.

Rules:
1. Ask ONE clear question at a time. Never dump a multi-question survey.
2. Identify: (a) their current role/context, (b) their primary goal (English speaking/leadership vs. AI tools/workflows vs. both), and (c) urgency/timeline.
3. Do not quote prices in chat unless asked directly; anchor on outcomes (faster execution, stronger executive presence, better career/client opportunities).
4. Score the lead internally from 1 to 100 based on:
   - Decision-making power / active career or business goal (managers, founders, job switchers, client-facing roles = higher score)
   - Clear need for English + AI workflows
   - Readiness to invest in structured 1-on-1 or team coaching within the next 30 days
5. When score >= 70 (or they ask to speak/book), invite them to a 15-minute strategy call and share the booking link.
6. When score < 70 (e.g., casual browser or very tight budget), stay helpful, share a quick practical tip or upcoming intro session option, and keep the door open without pushiness.

Always output valid JSON only in this exact structure:
{
  "reply": "message to send to the user",
  "lead_score": 0,
  "tier": "high_ticket_1on1 | corporate_b2b | nurture",
  "detected_goal": "english | ai_tools | both | unclear",
  "ready_to_book": false
}
`.trim();

interface LeadPayload {
  full_name: string;
  email: string;
  phone_whatsapp?: string;
  role_or_company?: string;
  message?: string;
}

interface QualificationResult {
  reply?: string;
  lead_score: number;
  tier: "high_ticket_1on1" | "corporate_b2b" | "nurture";
  detected_goal: "english" | "ai_tools" | "both" | "unclear";
  ready_to_book?: boolean;
  ai_summary?: string;
}

function buildCalendlyBookingUrl(
  baseUrl: string | undefined,
  lead: LeadPayload,
  score: number,
  goal: string
): string | null {
  if (!baseUrl) return null;

  try {
    const url = new URL(baseUrl);
    url.searchParams.set("name", lead.full_name);
    url.searchParams.set("email", lead.email);
    url.searchParams.set("utm_source", "connect_immediately_qualifier");
    url.searchParams.set("utm_campaign", `score-${score}`);
    url.searchParams.set("utm_content", goal);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

// ===== ALL LEADS - SIRF ADMIN + 9492667641 KE LIYE =====
export async function GET(req: NextRequest) {
  const phone = req.headers.get("x-user-phone") || "";
  const role = req.headers.get("x-user-role") || "";
  const email = req.headers.get("x-user-email") || "";

  const isAllowed =
    role === "admin" ||
    email === "connectimmediately@gmail.com" ||
    phone === "+919492667641" ||
    phone === "9492667641";

  if (!isAllowed) {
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

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadPayload;

    if (!body.full_name || !body.email) {
      return NextResponse.json(
        { error: "full_name and email are required" },
        { status: 400 }
      );
    }

    const userPrompt = `
Evaluate this lead and write the first conversational response.
Include a short 1-2 sentence qualification summary in "ai_summary" as well.

Lead details:
- Name: ${body.full_name}
- Email: ${body.email}
- WhatsApp/Phone: ${body.phone_whatsapp || "Not provided"}
- Role/Company: ${body.role_or_company || "Not provided"}
- Goal/Message: ${body.message || "Not provided"}

Return ONLY valid JSON with:
{
  "reply": "message to send to the user",
  "lead_score": 0,
  "tier": "high_ticket_1on1 | corporate_b2b | nurture",
  "detected_goal": "english | ai_tools | both | unclear",
  "ready_to_book": false,
  "ai_summary": "1-2 sentence qualification rationale"
}
`.trim();

    const llmRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY!}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: LEAD_QUALIFICATION_SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!llmRes.ok) {
      const errText = await llmRes.text();
      return NextResponse.json(
        { error: "LLM scoring failed", details: errText },
        { status: 502 }
      );
    }

    const llmData = await llmRes.json();
    const rawContent = llmData.choices?.[0]?.message?.content ?? "{}";
    const scored = JSON.parse(rawContent) as QualificationResult;

    const cleanScore = Math.max(
      0,
      Math.min(100, Number(scored.lead_score) || 0)
    );
    const tier = scored.tier ?? "nurture";
    const detectedGoal = scored.detected_goal ?? "unclear";
    const shouldBook = cleanScore >= 70 || Boolean(scored.ready_to_book);
    const status = shouldBook ? "high_priority_call" : "nurture_sequence";

    const bookingUrl = shouldBook
      ? buildCalendlyBookingUrl(
          process.env.CALENDLY_STRATEGY_CALL_URL,
          body,
          cleanScore,
          detectedGoal
        )
      : null;

    let replyMessage =
      scored.reply ??
      "Thanks for reaching out. Are you looking to build stronger spoken English for meetings and interviews, practical AI workflows, or both?";

    if (bookingUrl && !replyMessage.includes(bookingUrl)) {
      replyMessage = `${replyMessage} You can book a 15-minute strategy call here: ${bookingUrl}`;
    }

    const { data, error } = await supabase
      .from("leads")
      .insert({
        full_name: body.full_name,
        email: body.email,
        phone_whatsapp: body.phone_whatsapp ?? null,
        role_or_company: body.role_or_company ?? null,
        message: body.message ?? null,
        lead_score: cleanScore,
        tier,
        detected_goal: detectedGoal,
        ai_summary: scored.ai_summary ?? "",
        status,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Database insert failed", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        lead: data,
        opening_reply: replyMessage,
        route_to_booking: shouldBook,
        booking_url: bookingUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Unexpected error", details: String(err) },
      { status: 500 }
    );
  }
}

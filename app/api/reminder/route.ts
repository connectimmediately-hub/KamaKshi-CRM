import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, error: 'RESEND_API_KEY missing in Vercel' }, { status: 500 });
    }

    const resend = new Resend(apiKey);

    const students = [
      { parentEmail: "parent1@gmail.com", childName: "Aarav", type: "class" },
      { parentEmail: "parent2@gmail.com", childName: "Ananya", type: "fees" },
    ];

    const meetingLink = process.env.MEETING_LINK || "https://meet.google.com/tumhara-link";

    for (const s of students) {
      let subject = "";
      let message = "";

      if (s.type === "class") {
        subject = `Aaj ${s.childName} Ki Class Hai - Meeting Link Inside`;
        message = `Hello Parent! Aaj ${s.childName} ki 1-to-1 class hai.\n\nMeeting Link: ${meetingLink}\n\nPlease time pe join karein.\n\nThank You! - AshmaKshi & AjAkshi`;
      }

      if (s.type === "fees") {
        subject = `Fees Reminder - ${s.childName}`;
        message = `Hello Parent! ${s.childName} ki fees pending hai.\nDaily Rs.101 / Weekly Rs.599 / Monthly Rs.1000\n\nMeeting Link: ${meetingLink}\n\nPlease QR se pay karein. Thank You!`;
      }

      await resend.emails.send({
        from: "Talking Teachers <onboarding@resend.dev>",
        to: s.parentEmail,
        subject: subject,
        text: message,
      });
    }

    return NextResponse.json({ success: true, sent: students.length });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// app/api/chat/route.ts
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { message } = await req.json()
  const apiKey = process.env.GEMINI_API_KEY // <-- NEXT_PUBLIC_ HATA DIYA, ab private hai

  if (!apiKey) return NextResponse.json({ reply: "Gemini Key Vercel me nahi mili." })

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Tum KamaKshi CRM ki helpful assistant ho. Lead se pyar se Hinglish me baat karo. Lead ka message: ${message}` }] }]
      })
    })
    const data = await res.json()
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, samajh nahi aaya."
    return NextResponse.json({ reply })
  } catch {
    return NextResponse.json({ reply: "AI me thoda issue hai." })
  }
}

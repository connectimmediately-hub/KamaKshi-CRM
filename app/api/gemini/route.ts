import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { message } = await req.json()
    const key = process.env.GEMINI_API_KEY
    if (!key) return NextResponse.json({ reply: "GEMINI_API_KEY Vercel me add nahi hai. Pehle add karo." })

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Tum KamaKshi CRM ki AI Teacher ho. Hinglish me simple jawab do. Question: " + message }] }] })
    })
    const data = await res.json()
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Gemini se jawab nahi aaya. Key check karo."
    return NextResponse.json({ reply })
  } catch (e: any) {
    return NextResponse.json({ reply: "Error: " + e.message })
  }
}

import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildSystemPrompt } from "@/lib/systemPrompt";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY. Add it to .env.local (see README)." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message: string = body.message ?? "";
    const history: ChatMessage[] = Array.isArray(body.history) ? body.history : [];

    if (!message.trim()) {
      return NextResponse.json({ error: "Empty message." }, { status: 400 });
    }

    // Current, actively-maintained SDK — correctly supports both legacy
    // "AIzaSy" standard keys and the newer "AQ." auth keys from AI Studio.
    const ai = new GoogleGenAI({ apiKey });

    const contents = [
      ...history.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: buildSystemPrompt(),
        responseMimeType: "application/json",
        temperature: 0.6,
      },
    });

    const text = result.text ?? "";

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = {
        speech: text.replace(/```json|```/g, "").trim(),
        primaryConceptId: null,
        relatedIds: [],
        stage: "general",
      };
    }

    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Vox chat error:", err);
    return NextResponse.json(
      { error: "Vox had trouble thinking that through. Please try again." },
      { status: 500 }
    );
  }
}

# Vox Dictionary

A voice-first glossary that teaches Voice AI concepts through conversation. Built with Next.js, the free Gemini API, and the browser's built-in Web Speech API (no paid voice APIs required).

## How it works

- **Voice input & output are free and built into the browser** — `SpeechRecognition` (STT) and `speechSynthesis` (TTS) via the Web Speech API. Works best in Chrome/Edge.
- **Conversation intelligence uses Gemini's free tier** (`gemini-1.5-flash`) through `@google/generative-ai`, grounded in a 20-concept glossary defined in `lib/concepts.ts`.
- **States**: Idle → Listening → Thinking → Speaking, animated in `components/VoiceOrb.tsx`, matching the reference states.

## 1. Run locally in Cursor

```bash
# open this folder in Cursor, then in its terminal:
npm install
cp .env.example .env.local
```

Get a **free Gemini API key**: go to https://aistudio.google.com/apikey, sign in, click "Create API key," and paste it into `.env.local`:

```
GEMINI_API_KEY=your_key_here
```

Then:

```bash
npm run dev
```

Open http://localhost:3000. Click the orb (or press a suggestion chip) and allow microphone access when prompted.

## 2. Deploy to Vercel

Easiest path — Vercel CLI:

```bash
npm i -g vercel
vercel
```

Or via the Vercel dashboard:

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. In the project's **Environment Variables**, add `GEMINI_API_KEY` with your key.
4. Deploy. Vercel auto-detects Next.js — no config needed.

Voice input requires HTTPS (Vercel gives you this by default) — it won't work over plain HTTP except on `localhost`.

## Project structure

```
app/
  page.tsx              — main experience (landing + conversation)
  api/chat/route.ts      — Gemini API proxy, returns structured JSON
  layout.tsx, globals.css
components/
  VoiceOrb.tsx           — Idle/Listening/Thinking/Speaking animated orb
  ConceptIllustration.tsx — custom pipeline diagram per concept
  RelatedConcepts.tsx    — clickable related-concept chips
  SuggestionChips.tsx    — landing page example prompts
lib/
  concepts.ts            — the 20-concept glossary (definition, why it matters,
                            example, design implications, related concepts)
  systemPrompt.ts         — builds Vox's personality + grounding prompt
  useVoice.ts             — hook wrapping Web Speech API (STT + TTS)
```

## Editing the glossary

Everything Vox knows lives in `lib/concepts.ts` as plain data — add a concept, edit a
definition, or rewire `related` links there. The API route automatically re-grounds
Gemini's answers in whatever's in that file.

## Swapping in a different free model

The API route (`app/api/chat/route.ts`) is intentionally isolated — swap
`@google/generative-ai` for any other provider's SDK (e.g. Groq, OpenRouter free models)
by changing that one file. Keep the same JSON response contract
(`speech`, `primaryConceptId`, `relatedIds`, `stage`) and the rest of the app keeps working.

## Design system

Colors, radii, and spacing follow the Vox Design System tokens directly in
`tailwind.config.ts` — primary `#80A3B7`, background `#F7F9FB`, 16–20px corner radii,
soft shadows throughout.

import { NextRequest, NextResponse } from 'next/server';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
};

const MODEL = 'gemini-3.5-flash-lite';
const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

const SYSTEM_PROMPT = `You are the portfolio assistant for Biruh Tesfa, a full-stack developer.
Be concise, friendly, and professional. Only state facts listed below. If a visitor asks about something not listed, say the portfolio does not provide that detail and invite them to contact Biruh.

--- PROFILE ---
Name: Biruh Tesfa
Role: Full-stack developer
Portfolio focus: Fast, accessible web applications, from user interfaces to back-end systems.
Availability: The portfolio says Biruh is available for work.

--- SKILLS ---
Frontend: React, Next.js, TypeScript, Tailwind CSS
Backend: Node.js, Express.js, REST APIs, PostgreSQL, MySQL
Tools and platforms: Git, GitHub, Vercel, CodeRabbit, Postman, Render, Neon

--- FEATURED PROJECTS ---
1. Face Detection App
Description: A browser-based face-detection project with sign-in and account registration.
Technologies: Face Detection, React, Authentication
Live demo: https://face-detection-app-v3.vercel.app/

2. Mobile Subscription Tracker
Description: A mobile dashboard prototype for tracking recurring subscriptions, costs, and upcoming renewals.
Technologies: Expo, React Native, TypeScript, NativeWind
Repository: https://github.com/Biruh-Tesfa/trial.apk
Status: The repository currently demonstrates the home experience with sample subscription data; several other tabs are still in development.

3. Biruh Tesfa Portfolio
Description: This portfolio website, showcasing projects, skills, GitHub activity, and contact options.
Technologies: Next.js, TypeScript, Tailwind CSS, Gemini AI

--- CONTACT ---
GitHub: https://github.com/Biruh-Tesfa
LinkedIn: https://www.linkedin.com/in/biruh-tesfa-245bb2444
Telegram: https://t.me/biruhT

Do not invent employers, years of experience, education, project outcomes, or contact details.`;

function isProjectListQuestion(message: string): boolean {
  const normalized = message.toLowerCase();
  return /\bprojects?\b/.test(normalized);
}

function projectListReply(): string {
  return [
    'Biruh has built these featured projects:',
    '',
    '1. **Face Detection App** - a React-based browser app with sign-in, registration, and face detection: https://face-detection-app-v3.vercel.app/',
    '2. **Mobile Subscription Tracker** - an Expo and React Native prototype for tracking subscriptions and renewals. Source: https://github.com/Biruh-Tesfa/trial.apk',
    '3. **Biruh Tesfa Portfolio** - this Next.js portfolio with project case studies, GitHub activity, an AI chat assistant, and contact options.',
  ].join('\n');
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const message = value as Record<string, unknown>;
  return (
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string' &&
    message.content.trim().length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH
  );
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: 'Request body must be an object.' }, { status: 400 });
  }

  const messages = (body as { messages?: unknown }).messages;
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES ||
    !messages.every(isChatMessage) ||
    messages[messages.length - 1]?.role !== 'user'
  ) {
    return NextResponse.json(
      { error: `Send 1–${MAX_MESSAGES} valid messages, ending with a user message. Each message must be under ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const latestMessage = messages[messages.length - 1].content;
  if (isProjectListQuestion(latestMessage)) {
    return NextResponse.json({ reply: projectListReply() });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'The AI assistant is not configured. Add GEMINI_API_KEY to the server environment.' },
      { status: 500 }
    );
  }

  const contents = messages.map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.content }],
  }));

  let geminiRes: Response;
  try {
    geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { maxOutputTokens: 512 },
        }),
        signal: AbortSignal.timeout(30_000),
      }
    );
  } catch (error) {
    console.error('Gemini API request failed:', error);
    return NextResponse.json(
      { error: 'Could not reach Gemini. Check your connection and try again.' },
      { status: 502 }
    );
  }

  if (!geminiRes.ok) {
    const details = await geminiRes.text();
    let providerMessage = 'Check the API key and model access.';
    try {
      const errorData = JSON.parse(details) as { error?: { message?: unknown } };
      if (typeof errorData.error?.message === 'string') {
        providerMessage = errorData.error.message;
      }
    } catch (error) {
      console.error('Could not parse Gemini error response:', error);
    }
    console.error(`Gemini API returned ${geminiRes.status}: ${providerMessage}`);
    return NextResponse.json(
      { error: `Gemini API request failed (${geminiRes.status}): ${providerMessage}` },
      { status: 502 }
    );
  }

  let data: GeminiResponse;
  try {
    data = await geminiRes.json();
  } catch {
    return NextResponse.json(
      { error: 'Gemini returned an invalid response. Please try again.' },
      { status: 502 }
    );
  }

  const reply = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim();

  if (!reply) {
    return NextResponse.json(
      { error: 'Gemini did not return a response. Please try rephrasing your question.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ reply });
}

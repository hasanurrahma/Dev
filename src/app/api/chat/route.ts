import { NextRequest, NextResponse } from 'next/server';
import { buildSystemPrompt, faqReply } from '@/lib/portfolioContext';

type ChatRole = 'user' | 'assistant' | 'system';

interface ChatMessage {
  role: ChatRole;
  content: string;
}

const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY = 12;

function isValidMessage(m: unknown): m is ChatMessage {
  if (!m || typeof m !== 'object') return false;
  const msg = m as ChatMessage;
  return (
    (msg.role === 'user' || msg.role === 'assistant') &&
    typeof msg.content === 'string' &&
    msg.content.trim().length > 0 &&
    msg.content.length <= MAX_MESSAGE_LENGTH
  );
}

async function replyWithOpenAI(messages: ChatMessage[], apiKey: string): Promise<string> {
  const payload = {
    model: 'gpt-4o-mini',
    temperature: 0.4,
    max_tokens: 350,
    messages: [{ role: 'system', content: buildSystemPrompt() }, ...messages],
  };

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`OpenAI error ${res.status}: ${text.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('Empty model response');
  return content;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const incoming = Array.isArray(body?.messages) ? body.messages : null;

    if (!incoming) {
      return NextResponse.json({ error: 'messages array is required' }, { status: 400 });
    }

    const messages = incoming.filter(isValidMessage).slice(-MAX_HISTORY);
    if (messages.length === 0) {
      return NextResponse.json({ error: 'No valid messages provided' }, { status: 400 });
    }

    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) {
      return NextResponse.json({ error: 'A user message is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY?.trim();

    if (apiKey) {
      try {
        const reply = await replyWithOpenAI(messages, apiKey);
        return NextResponse.json({ reply, mode: 'openai' });
      } catch {
        // Fall through to FAQ if the API call fails
        const reply = faqReply(lastUser.content);
        return NextResponse.json({
          reply: `${reply}\n\n(Live AI is temporarily unavailable — answered from portfolio FAQ.)`,
          mode: 'faq',
        });
      }
    }

    return NextResponse.json({ reply: faqReply(lastUser.content), mode: 'faq' });
  } catch {
    return NextResponse.json({ error: 'Unable to process chat request' }, { status: 500 });
  }
}

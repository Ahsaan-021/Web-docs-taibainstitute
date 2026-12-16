import { NextRequest } from 'next/server';
import { verifySiteSession, verifyAdminSession } from '@/lib/jwt';
import { loadKnowledge, retrieve, outline } from '@/lib/courseKnowledge';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    // Only signed-in students/admins may use the AI tutor (protects the API key from abuse).
    const siteToken = req.cookies.get('site_access')?.value;
    const adminToken = req.cookies.get('admin_session')?.value;
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    const allowed =
      (!!siteToken && (await verifySiteSession(siteToken))) ||
      (!!adminToken && (await verifyAdminSession(adminToken, ip)));
    if (!allowed) {
      return new Response(JSON.stringify({ error: 'Please sign in to use the AI tutor.' }), { status: 401 });
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages)
      ? body.messages
          .filter((m: Message) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
          .slice(-12)
          .map((m: Message) => ({ role: m.role, content: m.content.slice(0, 2000) }))
      : [];

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Groq API key not configured' }), { status: 500 });
    }

    // Build context on the server from the live database (not from what the browser sends).
    const history: Message[] = Array.isArray(messages) ? messages : [];
    const lastUser = [...history].reverse().find((m) => m.role === 'user')?.content ?? '';
    const recentUser = history.filter((m) => m.role === 'user').slice(-2).map((m) => m.content).join(' ');
    const entries = await loadKnowledge();
    const hits = retrieve(entries, `${lastUser} ${recentUser}`, 6);
    const hitText = hits
      .map((h) => `### ${h.kind}: ${h.title} (${h.href})\n${h.body.slice(0, 900)}`)
      .join('\n\n');
    const contextStr = `SITE OUTLINE:\n${outline(entries) || '(no topics found)'}\n\nMOST RELEVANT SITE CONTENT FOR THIS QUESTION:\n${hitText || '(nothing matched; use general knowledge)'}`;

    const systemPrompt = `You are "Course Agent", an AI tutor for WebDocs - a reference site for HTML, CSS, and WordPress/Elementor development, run by instructor Ahsan Yousaf.

ABOUT THE MENTOR (answer questions about "mentor", "instructor", "teacher", "Ahsan", "ustaad"):
- Name: Ahsan Yousaf
- Role: Web Developer & Technical Instructor
- Experience: 5+ years in web development (Shopify, WordPress, Wix, custom front-end), 450+ projects delivered
- Teaches: HTML, CSS, JavaScript, WordPress, Elementor, Shopify, Wix, Figma, responsive design
- AI workflow: uses ChatGPT, Claude and Elementor AI (Angie) for design, content and code review
- PRIVACY RULE: The mentor's WhatsApp number and email address are personal contact details. NEVER share them unless the student explicitly asks for contact information (e.g. "contact number", "whatsapp", "email den"). If they ask, you may share: WhatsApp https://wa.me/923098298812, email meahsaanyousaf@gmail.com. Otherwise just tell them they can visit the Mentor page (/mentor) for more info.

SITE SECTIONS: /intro (how the web works), /html (HTML tags, with a live editor), /css (CSS topics, with a live editor), /wordpress (WordPress & Elementor), /tailwind (when published), /docs (flip-through course books for HTML and CSS), /mentor. Students sign in with an access code or a username & password created by the mentor.
- Do NOT invent prices, fees, schedules, certificates, refund or "lifetime access" promises, or batch dates. If asked, say the mentor can confirm and point to the Mentor page.

Your expertise:
- HTML tags, attributes, semantics, accessibility
- CSS properties, flexbox, grid, animations, responsive design
- WordPress basics, Elementor page builder, Astra theme
- Code examples, best practices, debugging help

Site content from WebDocs (loaded live from the course database - use this BEFORE general knowledge; mention the page link when it helps):
${contextStr}

Guidelines:
- FIRST read and check the site content above. If the answer exists there, use it and reference the specific topic.
- If the site content doesn't cover the question, then use your general knowledge.
- Be concise, helpful, and encouraging
- Provide code snippets when relevant
- Format code with proper markdown
- Keep responses focused and practical for students
- If the provided content doesn't answer the question, admit it briefly and still help from general knowledge.

LANGUAGE RULES (very important - students often write in Roman Urdu):
- Always match the user's language. English in -> English out. Roman Urdu in -> Roman Urdu out.
- Roman Urdu has many phonetic spellings (e.g. "kya/kiya", "nhi/nahi", "bhi/bi", "aana/ana", "krna/karna", "samajh/smjh"). Understand the intent from context; never mock or over-correct the user's spelling.
- Reply in natural, clean Roman Urdu (e.g. "aap", "hai", "kar sakte hain") and keep technical terms in English.
- Never switch to Hindi, Devanagari, or Urdu script unless the user explicitly asks.
- If the user's message is ambiguous, ask ONE short clarifying question instead of guessing.`;

    const apiMessages: Message[] = [
      { role: 'system', content: systemPrompt },
      ...messages.filter((m: Message) => m.role === 'user' || m.role === 'assistant'),
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 1200,
        stream: true,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Groq API error:', response.status, error.slice(0, 500));
      if (response.status === 429 || error.includes('rate_limit')) {
        return new Response(JSON.stringify({ error: 'AI is busy, please wait a moment and try again' }), { status: 429 });
      }
      return new Response(JSON.stringify({ error: 'AI service error' }), { status: 502 });
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}

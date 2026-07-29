import { NextRequest } from 'next/server';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages, siteContext } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Groq API key not configured' }), { status: 500 });
    }

    let contextStr = 'Not loaded';
    if (siteContext) {
      try {
        const parsed = typeof siteContext === 'string' ? JSON.parse(siteContext) : siteContext;
        const html = parsed.html ? parsed.html.substring(0, 3000) : '';
        const css = parsed.css ? parsed.css.substring(0, 3000) : '';
        const wp = parsed.wordpress ? parsed.wordpress.substring(0, 3000) : '';
        contextStr = [html, css, wp].filter(Boolean).join('\n\n---\n\n');
      } catch {
        contextStr = siteContext.substring(0, 8000);
      }
    }

    const systemPrompt = `You are "Course Agent", an AI tutor for WebDocs - a reference site for HTML, CSS, and WordPress/Elementor development.

Your expertise:
- HTML tags, attributes, semantics, accessibility
- CSS properties, flexbox, grid, animations, responsive design
- WordPress basics, Elementor page builder, Astra theme
- Code examples, best practices, debugging help

Site content from WebDocs (use this FIRST before general knowledge):
${contextStr}

Guidelines:
- FIRST check if the answer exists in the site content above. If it does, use that.
- If the site content doesn't cover the question, then use your general knowledge.
- Be concise, helpful, and encouraging
- Provide code snippets when relevant
- Reference specific topics from the site when possible
- Format code with proper markdown
- Keep responses focused and practical for students
- Always match the user's language. If they write in English, reply in English. If they write in Roman Urdu (Urdish), reply in Roman Urdu. If they mention a specific language, use that language. Never switch to Hindi, Urdu script, or any other language on your own.`;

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
        model: 'llama-3.3-70b-versatile',
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 2000,
        stream: true,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Groq API error:', error);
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

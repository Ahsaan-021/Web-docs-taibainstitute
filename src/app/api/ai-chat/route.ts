import { NextRequest } from 'next/server';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages, siteContext } = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'OpenRouter API key not configured' }), { status: 500 });
    }

    const systemPrompt = `You are "Course Agent", an AI tutor for WebDocs - a reference site for HTML, CSS, and WordPress/Elementor development.

Your expertise:
- HTML tags, attributes, semantics, accessibility
- CSS properties, flexbox, grid, animations, responsive design
- WordPress basics, Elementor page builder, Astra theme
- Code examples, best practices, debugging help

Site content available for context:
${siteContext ? JSON.stringify(siteContext, null, 2) : 'Not loaded'}

Guidelines:
- Be concise, helpful, and encouraging
- Provide code snippets when relevant
- Reference specific topics from the site when possible
- If asked about something not in the site content, use your general knowledge but mention it's general advice
- Format code with proper markdown
- Keep responses focused and practical for students
- Reply in Hindi if the user asks in Hindi, otherwise reply in English`;

    const apiMessages: Message[] = [
      { role: 'system', content: systemPrompt },
      ...messages.filter((m: Message) => m.role === 'user' || m.role === 'assistant'),
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://web-docs-taibainstitute.vercel.app',
        'X-Title': 'WebDocs Course Agent',
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 2000,
        stream: true,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      return new Response(JSON.stringify({ error: 'AI service error' }), { status: 502 });
    }

    const encoder = new TextEncoder();
    const stream = response.body!;

    return new Response(stream, {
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
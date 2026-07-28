import { NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: Request) {
  try {
    const { messages, siteContext } = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenRouter API key not configured' }, { status: 500 });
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
        stream: false,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      return NextResponse.json({ error: 'AI service error' }, { status: 502 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { X, MessageSquare, Loader2, BookOpen, Sparkles, Maximize2, Minimize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface SiteContext {
  html: string;
  css: string;
  wordpress: string;
  intro: string;
}

const STORAGE_KEY = 'webdocs-chat-history';

const INTRO_CONTENT = `INTRO TO WEB DEVELOPMENT (from the site's intro page):
- What is a Website?: A website is a collection of web pages hosted on a server and accessed via the internet. Each page is a document written in HTML with text, images, videos and links. Websites have domain names (like google.com) and are stored on web servers that deliver pages to your browser.
- How the Web Works: You type a URL -> DNS finds the server's IP address -> browser requests the page -> server sends HTML, CSS and files -> browser renders them into a visual page. This client-server model is the foundation of the internet.
- HTML, CSS & WordPress: HTML provides structure and content. CSS controls how it looks (colors, layout, fonts). WordPress lets you build websites visually without code, using themes and drag-and-drop builders like Elementor. Most modern sites use a combination of all three.
- Getting Started: Learn basic HTML tags, then add CSS to style pages. Once comfortable, explore WordPress to build complete sites faster.`;

export function CourseAgentWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [siteContext, setSiteContext] = useState<SiteContext | null>(null);
  const [contextLoading, setContextLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const progressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (m: Message) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.content === 'string' &&
              m.content.trim().length > 0
          );
          setMessages(valid);
        }
      }
    } catch {
      // ignore corrupted history
    }
  }, []);

  useEffect(() => {
    try {
      const toSave = messages.filter((m) => m.content && m.content.trim().length > 0);
      if (toSave.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && !siteContext && !contextLoading) {
      fetchSiteContext();
    }
  }, [isOpen]);

  const startProgress = () => {
    setProgress(5);
    progressTimer.current = setInterval(() => {
      setProgress(prev => {
        const increment = prev < 50 ? 10 : prev < 80 ? 5 : 2;
        const next = prev + increment;
        return next > 95 ? 95 : next;
      });
    }, 800);
  };

  const completeProgress = () => {
    if (progressTimer.current) {
      clearInterval(progressTimer.current);
      progressTimer.current = null;
    }
    setProgress(100);
    setTimeout(() => setProgress(0), 500);
  };

  const fetchSiteContext = async () => {
    setContextLoading(true);
    try {
      const res = await fetch('/api/site-content');
      if (res.ok) {
        const data = await res.json();
        const htmlStr = data.htmlTags?.map((t: any) => `# ${t.name}\n${t.description}\n${t.codeExample ? `Example:\n${t.codeExample}` : ''}\nCategory: ${t.category || 'General'}`).join('\n\n') || '';
        const cssStr = data.cssTopics?.map((t: any) => `# ${t.title}\n${t.description}\n${t.codeExample ? `Example:\n${t.codeExample}` : ''}\nCategory: ${t.category || 'General'}`).join('\n\n') || '';
        const wpStr = data.wpTopics?.map((t: any) => `# ${t.title}\n${t.description}\n${t.week ? `Week: ${t.week}` : ''}\nCategory: ${t.category || 'General'}`).join('\n\n') || '';
        setSiteContext({ html: htmlStr, css: cssStr, wordpress: wpStr, intro: INTRO_CONTENT });
      }
    } catch (e) {
      console.error('Failed to load site context:', e);
    } finally {
      setContextLoading(false);
    }
  };

  const buildHistory = (msgs: Message[], current: Message) => {
    const all = [...msgs, current];
    return all.slice(-10).map((m) => ({
      role: m.role,
      content: m.content.length > 1200 ? m.content.slice(0, 1200) : m.content,
    }));
  };

  const streamResponse = async (res: Response) => {
    let assistantContent = '';
    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(l => l.trim());
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;
            try {
              const parsed = JSON.parse(data);
              if (parsed.choices?.[0]?.delta?.content) {
                assistantContent += parsed.choices[0].delta.content;
                setMessages(prev => {
                  const newMessages = [...prev];
                  const lastIdx = newMessages.length - 1;
                  if (newMessages[lastIdx]?.role === 'assistant') {
                    newMessages[lastIdx] = { ...newMessages[lastIdx], content: assistantContent };
                  }
                  return newMessages;
                });
                setProgress(prev => Math.min(prev + 1, 99));
              }
            } catch {}
          }
        }
      }
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);
    startProgress();

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: buildHistory(messages, userMessage),
          siteContext,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        console.error('Chat request failed:', res.status, errBody.slice(0, 300));
        const isRateLimit = res.status === 429;
        await new Promise((r) => setTimeout(r, isRateLimit ? 4000 : 1500));
        const retry = await fetch('/api/ai-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: buildHistory(messages, userMessage),
            siteContext,
          }),
        });
        if (!retry.ok) {
          if (retry.status === 429 || isRateLimit) {
            setMessages(prev => [
              ...prev,
              { role: 'assistant', content: 'The AI is a bit busy right now (rate limit). Please wait 30 seconds and try again.' },
            ]);
            completeProgress();
            return;
          }
          throw new Error('Chat request failed');
        }
        await streamResponse(retry);
        completeProgress();
        return;
      }

      await streamResponse(res);
      completeProgress();
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => {
        const next = [...prev];
        if (next.length && next[next.length - 1].role === 'assistant' && next[next.length - 1].content === '') {
          next.pop();
        }
        return [...next, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }];
      });
      completeProgress();
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setSiteContext(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    fetchSiteContext();
  };

  const toggleOpen = () => setIsOpen(!isOpen);

  const toggleBtn = (
    <button
      onClick={toggleOpen}
      className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-brand-500 text-white shadow-md flex items-center justify-center hover:bg-brand-600 transition-all duration-200 hover:scale-105"
      aria-label="Open Course Agent"
    >
      <Sparkles className="w-7 h-7" />
      <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">AI</span>
    </button>
  );

  if (!isOpen) return toggleBtn;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 bg-[var(--color-surface)] text-[var(--color-text-primary)] rounded-2xl shadow-md border border-[var(--color-border)] flex flex-col overflow-hidden animate-slide-up ${
        expanded
          ? 'inset-4 w-auto h-auto max-w-none'
          : 'w-[calc(100vw-2rem)] sm:w-[420px] h-[520px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-[var(--color-surface-secondary)] border-b border-[var(--color-border)] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--color-text-primary)]">Course Agent</h3>
            <p className="text-xs text-[var(--color-text-tertiary)]">WebDocs AI Tutor</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 rounded-lg hover:bg-[var(--color-surface-tertiary)] transition text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
            aria-label={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
          <button
            onClick={toggleOpen}
            className="p-2 rounded-lg hover:bg-[var(--color-surface-tertiary)] transition text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Context Status */}
      {(siteContext || contextLoading) && (
        <div className="px-4 py-2 bg-[color-mix(in_srgb,var(--color-brand-500)_10%,var(--color-surface))] border-b border-[var(--color-border)] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-sm">
            <BookOpen className="w-4 h-4 text-[var(--color-link)]" />
            <span className="text-[var(--color-link)]">
              {contextLoading ? 'Loading site knowledge...' : '✅ Site content loaded'}
            </span>
          </div>
          {siteContext && (
            <button onClick={clearChat} className="text-xs text-[var(--color-link)] hover:underline">
              Refresh
            </button>
          )}
        </div>
      )}

      {/* Progress Bar */}
      {loading && progress > 0 && progress < 100 && (
        <div className="w-full h-1 bg-[var(--color-surface-tertiary)] shrink-0">
          <div
            className="h-full bg-brand-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.length === 0 && (
          <div className="text-center text-[var(--color-text-secondary)] py-8">
            <MessageSquare className="w-12 h-12 mx-auto text-[var(--color-border)] mb-3" />
            <p className="text-sm">Hi! I'm your Course Agent. Ask me about:</p>
            <ul className="text-xs text-left max-w-xs mx-auto mt-2 space-y-1">
              <li>• HTML tags & usage</li>
              <li>• CSS properties & flexbox</li>
              <li>• WordPress & Elementor</li>
              <li>• Code examples from WebDocs</li>
            </ul>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl ${msg.role === 'user'
              ? 'bg-brand-500 text-white rounded-br-none'
              : 'bg-[var(--color-surface-tertiary)] text-[var(--color-text-primary)] rounded-bl-none shadow-sm'}`}>
              {msg.role === 'assistant' ? (
                <div className="prose prose-sm max-w-none text-[var(--color-text-primary)]">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="whitespace-pre-wrap break-words">{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {loading && !messages.some(m => m.role === 'assistant' && m.content === '') && (
          <div className="flex justify-start">
            <div className="bg-[var(--color-surface-tertiary)] p-4 rounded-2xl rounded-bl-none shadow-sm">
              <div className="flex gap-1">
                <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
                <span className="text-sm text-[var(--color-text-tertiary)]">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 border-t border-[var(--color-border)] bg-[var(--color-surface-secondary)] shrink-0">
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about HTML, CSS, WordPress, Elementor..."
            rows={1}
            className="flex-1 p-3 border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none text-sm"
            disabled={loading}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(e);
              }
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium whitespace-nowrap"
            aria-label="Send message"
          >
            <MessageSquare className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-[var(--color-text-tertiary)] text-center mt-2">Press Enter to send • Shift+Enter for new line</p>
      </form>
    </div>
  );
}

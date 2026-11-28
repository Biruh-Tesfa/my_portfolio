'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import portraitImage from '../lib/photo_2026-11-25_20-08-50.jpg';

interface Message {
   role: 'user' | 'assistant';
   content: string;
   }

const SUGGESTIONS = [
  'What projects have biruh built?',
  `What is biruh's tech stack?`,
  'Is biruh available for work?',
  `Tell me about biruh's experience`,
];

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! you can ask me about Biruh's skills, portfolio, and availability. " },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open, messages]);

  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setInput('');
    const next: Message[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setLoading(true);
    try {
      const history = next.slice(1).slice(-20);
      if (history[0]?.role === 'assistant') history.shift();

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json() as { reply?: unknown; error?: unknown };
      if (!res.ok) {
        throw new Error(typeof data.error === 'string' ? data.error : `Chat request failed (${res.status}).`);
      }
      if (typeof data.reply !== 'string' || !data.reply.trim()) {
        throw new Error('The assistant returned an empty response. Please try again.');
      }
      setMessages([...next, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      const message = error instanceof Error && error.name === 'TypeError'
        ? 'Could not reach the chat service. Please try again.'
        : error instanceof Error
          ? error.message
          : 'The chat service failed unexpectedly. Please try again.';
      setMessages([...next, { role: 'assistant', content: message }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Biruh's AI assistant"
          className="fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-full bg-hope-600 py-1.5 pl-1.5 pr-4 text-white shadow-xl shadow-hope-500/40 transition-all hover:scale-105 hover:bg-hope-500 lg:bottom-6"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white/80">
            <Image
              src={portraitImage}
              alt=""
              fill
              sizes="40px"
              className="object-cover object-top"
            />
          </span>
          <span className="text-sm font-semibold">Biruh&apos;s AI assistant</span>
        </button>
      )}

      {/* Chat drawer */}
      <div
        className={`fixed bottom-36 right-5 z-50 flex w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-hope-200 bg-[var(--background)] shadow-2xl transition-all duration-300 dark:border-zinc-700 dark:bg-zinc-900 lg:bottom-20 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-hope-200/50 bg-hope-600 px-4 py-3 dark:border-zinc-800">
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white/80">
            <Image
              src={portraitImage}
              alt=""
              fill
              sizes="40px"
              className="object-cover object-top"
            />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white">Biruh&apos;s AI assistant</p>
            <p className="text-[10px] text-hope-100">Ask me about Biruh&apos;s portfolio</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Biruh's AI assistant"
            className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 p-4" style={{ maxHeight: '300px' }}>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-hope-600 text-white rounded-br-sm'
                  : 'bg-hope-50 text-zinc-800 rounded-bl-sm dark:bg-zinc-800 dark:text-zinc-100'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-hope-50 px-4 py-3 dark:bg-zinc-800">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-hope-400 dark:bg-zinc-500" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)}
                className="rounded-full border border-hope-200 bg-hope-50 px-3 py-1 text-[11px] font-medium text-hope-600 transition-colors hover:bg-hope-100 dark:border-hope-800 dark:bg-hope-900/30 dark:text-hope-400">
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-hope-100 p-3 dark:border-zinc-800">
          <input
            ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything…"
            className="flex-1 rounded-xl border border-zinc-200 bg-hope-50/50 px-3 py-2 text-sm outline-none placeholder-zinc-400 transition-colors focus:border-hope-500 focus:ring-2 focus:ring-hope-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
          />
          <button type="submit" disabled={!input.trim() || loading}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-hope-600 text-white transition-all hover:bg-hope-500 disabled:opacity-40">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 rotate-90">
              <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}

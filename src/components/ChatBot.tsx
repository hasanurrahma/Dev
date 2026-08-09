'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import styles from './ChatBot.module.css';

type Role = 'user' | 'assistant';

interface Message {
  role: Role;
  content: string;
}

const SUGGESTIONS = [
  'What are your skills?',
  'Show projects',
  'What is your education?',
  'How can I contact you?',
];

const WELCOME: Message = {
  role: 'assistant',
  content:
    "Hi — I'm Hasanur's portfolio assistant. Ask about skills, projects, experience, education, or how to get in touch.",
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages: Message[] = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content: c }) => ({ role, content: c })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Chat request failed');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply! }]);
    } catch {
      setError('Could not get a reply. Please try again.');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry — something went wrong. You can also use the Contact form below.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  return (
    <div className={styles.root}>
      {open && (
        <section className={styles.panel} aria-label="AI portfolio assistant">
          <header className={styles.header}>
            <div className={styles.headerLeft}>
              <span className={styles.avatar}>
                <Icon name="bot" size={18} />
              </span>
              <div>
                <p className={styles.title}>Ask Hasanur AI</p>
                <p className={styles.subtitle}>Portfolio assistant</p>
              </div>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <Icon name="close" size={16} />
            </button>
          </header>

          <div className={styles.messages} ref={listRef}>
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={`${styles.bubble} ${m.role === 'user' ? styles.user : styles.bot}`}
              >
                {m.content}
              </div>
            ))}
            {loading && <p className={styles.typing}>Thinking…</p>}
          </div>

          {messages.length <= 2 && (
            <div className={styles.suggestions}>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={styles.chip}
                  disabled={loading}
                  onClick={() => void send(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {error && <p className={styles.error}>{error}</p>}

          <form className={styles.composer} onSubmit={onSubmit}>
            <input
              ref={inputRef}
              className={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, education, projects…"
              maxLength={800}
              disabled={loading}
              aria-label="Message"
            />
            <button
              type="submit"
              className={styles.sendBtn}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Icon name="send" size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={styles.launcher}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close AI chat' : 'Open AI chat'}
      >
        <Icon name={open ? 'close' : 'chatbot'} size={24} />
      </button>
    </div>
  );
}

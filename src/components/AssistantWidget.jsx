import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { answerUserQuestion } from '../data/assistantBrain';

const QUICK_PROMPTS = [
  'IIT Bombay win?',
  'Best projects?',
  'Why hire him?',
  'Tech stack?',
  'Contact info?',
];

/* Turns inline URLs / emails inside bot responses into clean clickable links */
function FormattedText({ text }) {
  const parts = text.split(/(https?:\/\/[^\s·]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g);
  return (
    <span className="whitespace-pre-line">
      {parts.map((part, i) => {
        if (/^https?:\/\//.test(part)) {
          return (
            <a
              key={i}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#D4FA2A]/70 underline-offset-2 text-[#D4FA2A] hover:text-white break-all"
            >
              {part.replace(/^https?:\/\//, '')}
            </a>
          );
        }
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(part)) {
          return (
            <a
              key={i}
              href={`mailto:${part}`}
              className="underline decoration-[#D4FA2A]/70 underline-offset-2 text-[#D4FA2A] hover:text-white"
            >
              {part}
            </a>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </span>
  );
}

export function AssistantWidget({ profile }) {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Hi! I'm Neeraj's personal AI assistant—trained on his verified resume, GitHub, and IIT Bombay Health-a-thon win. Ask me anything about him!`,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, typing]);

  const sendMessage = (rawText) => {
    const txt = (rawText ?? input).trim();
    if (!txt) return;
    setMessages((prev) => [...prev, { role: 'user', text: txt }]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = answerUserQuestion(txt, profile);
      setTyping(false);
      setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
    }, 240);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="w-[335px] sm:w-[375px] bg-[#0F120E] text-white rounded-[24px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.48)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#0B3B2B] flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D4FA2A] text-[#0E100D] flex items-center justify-center">
                  <Bot className="w-4 h-4" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight">Neeraj&apos;s AI</p>
                  <p className="text-[11px] text-[#D4FA2A]/90 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4FA2A]" />
                    Ask anything about Neeraj
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-80 overflow-y-auto px-4 py-4 space-y-3 text-[13px] leading-relaxed">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl ${
                      m.role === 'user'
                        ? 'bg-[#D4FA2A] text-[#0E100D] font-medium rounded-br-md'
                        : 'bg-white/[0.08] text-white/92 rounded-bl-md border border-white/[0.06]'
                    }`}
                  >
                    {m.role === 'bot' ? <FormattedText text={m.text} /> : m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-white/[0.08] text-[#D4FA2A] text-xs font-mono tracking-widest">
                    ···
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompt chips */}
            <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-[#D4FA2A] hover:text-[#0E100D] text-white/75 border border-white/10 transition-colors cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 pt-1.5 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Neeraj..."
                className="flex-1 bg-white/[0.07] border border-white/10 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4FA2A]"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-[#D4FA2A] text-[#0E100D] flex items-center justify-center hover:bg-[#E3FF66] transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom floating pill + chat button */}
      <div className="flex items-center gap-2.5">
        {!open && showBubble && (
          <motion.button
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => {
              setOpen(true);
              setShowBubble(false);
            }}
            className="hidden sm:flex items-center gap-2 bg-[#0E100D] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-[0_12px_28px_rgba(0,0,0,0.28)] border border-white/10 hover:border-[#D4FA2A]/50 transition-colors cursor-pointer"
          >
            Ask me anything about Neeraj.
          </motion.button>
        )}
        <button
          onClick={() => {
            setOpen((v) => !v);
            setShowBubble(false);
          }}
          className="w-12 h-12 rounded-full bg-[#0E100D] text-white hover:bg-[#D4FA2A] hover:text-[#0E100D] flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.3)] border border-white/10 transition-colors cursor-pointer"
          aria-label="Open portfolio assistant"
        >
          {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}

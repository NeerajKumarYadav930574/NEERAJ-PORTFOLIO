import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

const QUICK_PROMPTS = [
  'Tell me about his projects',
  'What tech stack does he use?',
  'Education & background?',
  'How can I contact him?',
];

function getReply(question, profile) {
  const q = question.toLowerCase();
  if (q.includes('cyberforge')) {
    return `CyberForge is Neeraj's adaptive AI banking fraud prevention & MFA platform built with Python, FastAPI, Isolation Forest ML, MySQL, keystroke biometrics, Haversine impossible-travel checks, and physical ESP32 hardware approval. Live demo: https://cyberforge-kappa.vercel.app`;
  }
  if (q.includes('cliniq')) {
    return `ClinIQ+ won Special Recognition and a ₹1,00,000 cash prize as a Top 30 Finalist at Health-a-thon 2026, IIT Bombay (28 Nov 2026)! It's an AI-powered healthcare platform supporting collaboration between patients and doctors with HbA1c trends, kidney-risk analytics, and centralized patient records.`;
  }
  if (q.includes('iit') || q.includes('bombay') || q.includes('prize') || q.includes('award') || q.includes('health-a-thon')) {
    return `Neeraj's team won Special Recognition and a ₹1,00,000 cash prize at Health-a-thon 2026, held at IIT Bombay (28 November 2026), shortlisted among the Top 30 finalist teams for their healthcare project ClinIQ!`;
  }
  if (q.includes('sentinel') || q.includes('hardware') || q.includes('esp32')) {
    return `Sentinel is an AI digital banking fraud prevention system with real-time 0–100 login/transaction risk scoring and a MicroPython ESP32 OLED hardware token for physical approve/reject verification. Live demo: https://bank-authentication-hardware-token.vercel.app`;
  }
  if (q.includes('silent guard') || q.includes('mental')) {
    return `Silent Guard is an NLP-powered mental health early-detection prototype using sentiment scoring, behavioral patterns, dynamic Low/Medium/High risk levels, and explainable triggering-factor alerts—built with TypeScript, React, Express 5, and PostgreSQL.`;
  }
  if (q.includes('cloudfrontier') || q.includes('razorpay')) {
    return `CloudFrontier is a failed-payment recovery platform that ingests Razorpay webhooks, classifies failures, predicts recoverability, and picks the next-best retry action (Python, FastAPI, Next.js, PostgreSQL, Docker).`;
  }
  if (q.includes('kavach') || q.includes('scam')) {
    return `Kavach is a bilingual English/Hindi digital payment scam analyzer with a 0–100 risk engine, Web Speech API live scam-call detection, guardian alerts, and audio warnings.`;
  }
  if (q.includes('phish') || q.includes('spam') || q.includes('email detector')) {
    return `The Email Phishing Detector classifies spam/phishing using TF-IDF + Multinomial Naive Bayes (~95–98% reported accuracy) with regex malicious URL detection and keyword highlighting. Live demo: https://email-phising-detector.vercel.app`;
  }
  if (q.includes('skycast') || q.includes('weather')) {
    return `SkyCast Pro is a sleek weather forecasting dashboard powered by Python and the OpenWeather API with real-time conditions, °C/°F switching, and 5-day forecasts. Live demo: https://sky-cast-pro-zeta.vercel.app/`;
  }
  if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('github')) {
    return `Neeraj has built impactful full-stack, AI/ML, and security projects including CLINIQ+ (AI diabetes care dashboard), CyberForge (real-time payment fraud protection), Silent Guard (NLP mental health monitoring prototype), Sentinel (supply chain graph fraud detection), SkyCast Pro (Flask weather API app), and FinTrack. Click any folder card in the Work section to explore full details!`;
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language')) {
    return `Core stack: Python, C++, Java, JavaScript, HTML, CSS, SQL, Git & GitHub. Frameworks & tools: Flask, Bootstrap, TextBlob, REST APIs, and VS Code. Areas of focus: Data Structures & Algorithms, Web Development, AI/ML, and Hackathon prototyping.`;
  }
  if (q.includes('education') || q.includes('college') || q.includes('vit')) {
    return `Neeraj is pursuing B.Tech in Computer Science at VIT Bhopal University (2025 – Ongoing), focused on DSA, Full-Stack Web Development, AI/ML, and Cybersecurity. Previously he studied at Army Public School Nehru Road, Lucknow.`;
  }
  if (q.includes('intern') || q.includes('experience') || q.includes('work') || q.includes('pinnacle') || q.includes('gssoc')) {
    return `He completed a Python Developer Internship at Pinnacle Labs, building application-oriented programs, and serves as a GSSoC 2026 Ambassador in the open-source community. He also holds HackerRank certifications in Problem Solving and Python Basics/Intermediate plus Fundamentals of AI/ML.`;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
    return `You can reach Neeraj directly at ${profile.email} or call/WhatsApp +91 ${profile.phone}. You can also connect via LinkedIn (${profile.linkedinHandle}) or GitHub (${profile.githubHandle}).`;
  }
  return `Thanks for asking! Neeraj Kumar Yadav is a CS student at VIT Bhopal focused on Web Development, AI/ML, and Fintech/Security. Try asking about his projects, tech stack, internship, resume, or contact details!`;
}

export function AssistantWidget({ profile }) {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Neeraj's portfolio assistant. Ask me anything about his projects, skills, internship, or how to get in touch.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = (rawText) => {
    const txt = (rawText ?? input).trim();
    if (!txt) return;
    const reply = getReply(txt, profile);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: txt },
      { role: 'bot', text: reply },
    ]);
    setInput('');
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
            className="w-[330px] sm:w-[360px] bg-[#111310] text-white rounded-[26px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#0B3B2B] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight">Ask Neeraj&apos;s AI</p>
                  <p className="text-[11px] text-[#D9FF2F]/85 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF2F]" />
                    Instant portfolio guide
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
            <div className="max-h-72 overflow-y-auto px-4 py-4 space-y-3 text-[13px] leading-relaxed">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl ${
                      m.role === 'user'
                        ? 'bg-[#D9FF2F] text-[#111310] font-medium rounded-br-md'
                        : 'bg-white/10 text-white/90 rounded-bl-md'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick prompt chips */}
            <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/8 hover:bg-[#D9FF2F] hover:text-[#111310] text-white/75 border border-white/10 transition-colors cursor-pointer"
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
                placeholder="Ask about projects, skills..."
                className="flex-1 bg-white/8 border border-white/10 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9FF2F]"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center hover:bg-[#E5FF6E] transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom floating pill + chat button matching c_02.jpg */}
      <div className="flex items-center gap-2.5">
        {!open && showBubble && (
          <motion.button
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => {
              setOpen(true);
              setShowBubble(false);
            }}
            className="hidden sm:flex items-center gap-2 bg-[#111310] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-[0_12px_28px_rgba(0,0,0,0.28)] border border-white/10 hover:border-[#D9FF2F]/50 transition-colors cursor-pointer"
          >
            Hi! Ask me anything about Neeraj.
          </motion.button>
        )}
        <button
          onClick={() => {
            setOpen((v) => !v);
            setShowBubble(false);
          }}
          className="w-12 h-12 rounded-full bg-[#111310] text-white hover:bg-[#D9FF2F] hover:text-[#111310] flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.3)] border border-white/10 transition-colors cursor-pointer"
          aria-label="Open portfolio assistant"
        >
          {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}

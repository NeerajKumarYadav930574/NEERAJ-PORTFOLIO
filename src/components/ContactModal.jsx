import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Github, Linkedin, Send, CheckCircle2, Copy, Check } from 'lucide-react';

export function ContactModal({ open, onClose, profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open user's mail client pre-filled + show confirmation state
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="w-full max-w-xl bg-[#111310] text-white rounded-[30px] border border-white/10 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-widest text-[#D9FF2F]">
                    <span className="w-2 h-2 rounded-full bg-[#D9FF2F] animate-pulse" />
                    Available for internships & collabs
                  </span>
                  <h3 className="font-display text-3xl font-semibold mt-2 tracking-tight">
                    Let&apos;s build something great.
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setSent(false);
                    onClose();
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D9FF2F] hover:text-[#111310] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close contact dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick direct links */}
              <div className="grid sm:grid-cols-2 gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-left text-xs transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="w-4 h-4 text-[#D9FF2F] shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#D9FF2F] shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-white/45 shrink-0" />
                  )}
                </button>

                <a
                  href={`tel:+91${profile.phone}`}
                  className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D9FF2F] shrink-0" />
                  <span>+91 {profile.phone}</span>
                </a>
              </div>

              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#D9FF2F]/15 text-[#D9FF2F] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="font-display text-2xl font-medium">Message ready in your mail app!</p>
                  <p className="text-sm text-white/65 max-w-sm mx-auto">
                    You can also reach out directly on LinkedIn or GitHub—I typically reply within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9FF2F]"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Your email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9FF2F]"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about the role, internship, hackathon, or project idea..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.06] border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9FF2F] resize-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D9FF2F] hover:text-[#111310] flex items-center justify-center transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D9FF2F] hover:text-[#111310] flex items-center justify-center transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9FF2F] text-[#111310] hover:bg-[#E5FF6E] font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Send message
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

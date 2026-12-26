import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, Github, Linkedin } from 'lucide-react';
import { PROFILE, RESUME_DATA } from '../data/portfolioData';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=850,height=1050');
    if (!win) {
      window.print();
      return;
    }
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${PROFILE.name} - Resume</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111; margin: 36px 44px; line-height: 1.42; font-size: 13px; }
            h1 { margin: 0 0 4px; font-size: 26px; letter-spacing: -0.02em; }
            .sub { color: #333; margin: 0 0 10px; font-size: 12.5px; }
            .meta { display: flex; flex-wrap: wrap; gap: 14px; font-size: 11.5px; color: #444; margin-bottom: 18px; }
            h2 { font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; background: #111310; color: #D9FF2F; padding: 4px 10px; margin: 16px 0 8px; }
            .row { display: flex; justify-content: space-between; margin-bottom: 6px; }
            .bold { font-weight: 700; }
            p, li { margin: 3px 0; }
            ul { padding-left: 18px; margin: 4px 0; }
            @media print { body { margin: 20px 28px; } }
          </style>
        </head>
        <body>
          <h1>${PROFILE.name}</h1>
          <p class="sub">${RESUME_DATA.headline}</p>
          <div class="meta">
            <span>Email: ${PROFILE.email}</span>
            <span>Phone: +91 ${PROFILE.phone}</span>
            <span>LinkedIn: ${PROFILE.linkedinHandle}</span>
            <span>GitHub: ${PROFILE.githubHandle}</span>
          </div>
          <h2>Technical Skills</h2>
          ${Object.entries(RESUME_DATA.skills)
            .map(([k, v]) => `<p><span class="bold">${k}:</span> ${v}</p>`)
            .join('')}
          <h2>Education</h2>
          ${RESUME_DATA.education
            .map(
              (ed) =>
                `<div class="row"><span><span class="bold">${ed.degree}</span> — ${ed.school}</span><span>${ed.period}</span></div>`
            )
            .join('')}
          <h2>Experience</h2>
          ${RESUME_DATA.experience
            .map(
              (ex) =>
                `<p><span class="bold">${ex.role} — ${ex.org}:</span> ${ex.desc}</p>`
            )
            .join('')}
          <h2>Selected Projects</h2>
          ${RESUME_DATA.projects
            .map((p) => `<p><span class="bold">${p.name} —</span> ${p.desc}</p>`)
            .join('')}
          <h2>Certifications & Achievements</h2>
          <ul>${RESUME_DATA.certifications.map((c) => `<li>${c}</li>`).join('')}</ul>
          <h2>Additional Information</h2>
          <p><span class="bold">Languages:</span> ${RESUME_DATA.languages} | <span class="bold">Interests:</span> Web Development, AI/ML, Cybersecurity, Open Source</p>
          <script>window.onload = () => { window.print(); };</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[78] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-3xl bg-white text-[#111310] rounded-[26px] shadow-[0_32px_90px_rgba(0,0,0,0.55)] overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Action Header */}
            <div className="px-5 sm:px-7 py-4 bg-[#111310] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9FF2F] truncate">
                  resume.pdf
                </span>
                <span className="hidden sm:inline text-xs text-white/45">
                  {PROFILE.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D9FF2F] text-[#111310] hover:bg-[#E5FF6E] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Download / Print PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close resume"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean crisp paper sheet preview */}
            <div className="p-6 sm:p-10 overflow-y-auto bg-[#FAFAF8] text-[#111310] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-black/10">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#454A42] mt-1 max-w-md leading-relaxed">
                    {RESUME_DATA.headline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-[#333]">
                    <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:text-[#0B3B2B]">
                      <Mail className="w-3.5 h-3.5" /> {PROFILE.email}
                    </a>
                    <a href={`tel:+91${PROFILE.phone}`} className="inline-flex items-center gap-1 hover:text-[#0B3B2B]">
                      <Phone className="w-3.5 h-3.5" /> +91 {PROFILE.phone}
                    </a>
                    <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#0B3B2B]">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#0B3B2B]">
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                    </a>
                  </div>
                </div>
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  className="w-20 h-24 rounded-xl object-cover object-top border border-black/10 shadow-sm shrink-0"
                />
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] bg-[#111310] text-[#D9FF2F] inline-block px-3 py-1 rounded-md mb-3">
                  Technical Skills
                </h3>
                <div className="space-y-1.5 text-[13px] text-[#2A2D28]">
                  {Object.entries(RESUME_DATA.skills).map(([k, v]) => (
                    <p key={k}>
                      <strong className="text-[#111310]">{k}:</strong> {v}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] bg-[#111310] text-[#D9FF2F] inline-block px-3 py-1 rounded-md mb-3">
                  Education
                </h3>
                <div className="space-y-2 text-[13px]">
                  {RESUME_DATA.education.map((ed) => (
                    <div key={ed.degree} className="flex flex-wrap justify-between gap-2">
                      <div>
                        <strong className="text-[#111310]">{ed.degree}</strong>
                        <span className="text-[#5A5E57]"> — {ed.school}</span>
                      </div>
                      <span className="font-mono text-xs text-[#5A5E57]">{ed.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] bg-[#111310] text-[#D9FF2F] inline-block px-3 py-1 rounded-md mb-3">
                  Experience
                </h3>
                <div className="space-y-2.5 text-[13px] text-[#2A2D28]">
                  {RESUME_DATA.experience.map((ex) => (
                    <p key={ex.role}>
                      <strong className="text-[#111310]">
                        {ex.role} — {ex.org}:
                      </strong>{' '}
                      {ex.desc}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] bg-[#111310] text-[#D9FF2F] inline-block px-3 py-1 rounded-md mb-3">
                  Projects
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-[12.5px]">
                  {RESUME_DATA.projects.map((p) => (
                    <div
                      key={p.name}
                      className="p-3 rounded-xl bg-white border border-black/[0.06]"
                    >
                      <p className="font-display font-semibold text-[#111310]">{p.name}</p>
                      <p className="text-[#5A5E57] mt-0.5 leading-snug">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] bg-[#111310] text-[#D9FF2F] inline-block px-3 py-1 rounded-md mb-3">
                  Certifications &amp; Achievements
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-[13px] text-[#2A2D28]">
                  {RESUME_DATA.certifications.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

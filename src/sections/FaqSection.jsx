import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { FAQS } from '../data/portfolioData';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A5E57] dark:text-white/55 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#111310] dark:bg-[#D9FF2F]" />
            FAQ
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-[#111310] dark:text-white">
            Questions
            <br />
            recruiters ask.
          </h2>
          <p className="mt-4 text-sm text-[#5A5E57] dark:text-white/60 max-w-xs leading-relaxed">
            Still curious about something? Use the chat assistant in the corner or reach out directly via email.
          </p>
        </div>

        {/* Right Notched Black-Top Accordion Cards */}
        <div className="lg:col-span-7 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.num}
                className="faq-card-shell bg-[#111310] dark:bg-[#222A20] p-[3px] shadow-[0_10px_28px_rgba(17,19,16,0.1)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)]"
              >
                <div className="h-3.5 flex items-end px-4">
                  <div className="w-24 h-2.5 bg-[#ECECE7] dark:bg-[#131712] rounded-t-lg opacity-90" />
                </div>

                <div className="bg-[#F7F7F4] dark:bg-[#131712] rounded-[15px] overflow-hidden transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span className="font-display font-semibold text-xl sm:text-2xl text-[#111310] dark:text-[#D9FF2F] tabular-nums">
                        {item.num}
                      </span>
                      <span className="font-medium text-[15px] sm:text-[16px] text-[#111310] dark:text-white leading-snug">
                        {item.q}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#D9FF2F] text-[#111310]'
                          : 'bg-[#111310] dark:bg-white/10 text-white hover:bg-[#0B3B2B] dark:hover:bg-[#D9FF2F] dark:hover:text-[#111310]'
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" strokeWidth={2.4} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2.4} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pl-[54px] sm:pl-[68px] text-[14.5px] text-[#5A5E57] dark:text-white/68 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

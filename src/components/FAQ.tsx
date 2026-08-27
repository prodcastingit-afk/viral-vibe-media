import { useState } from 'react';
import { FAQS } from '../data/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-black relative border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
            Got Questions?
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Clear answers about our websites, promotion reach, and workflow.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-zinc-950 border-cyan-500/40 shadow-lg shadow-cyan-950/30'
                    : 'bg-zinc-950/80 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-cyan-500/20 text-cyan-400 rotate-180'
                        : 'bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    <i className="fa-solid fa-chevron-down text-xs"></i>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-zinc-300 text-sm sm:text-base font-light leading-relaxed border-t border-zinc-900">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick contact prompt */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-zinc-950 border border-zinc-800/80">
          <p className="text-zinc-300 text-sm">
            Have a custom requirement or special enquiry?
          </p>
          <a
            href="https://wa.me?text=Hello%20ViralVibe%20Media,%20I%20have%20a%20question"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-cyan-400 hover:text-cyan-300 font-semibold text-sm underline underline-offset-4"
          >
            <i className="fa-brands fa-whatsapp"></i>
            <span>Chat directly on WhatsApp with the Founder</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip badge */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-xl backdrop-blur-md animate-fade-in">
          <span>Chat directly on WhatsApp!</span>
        </div>
      )}

      {/* Floating Button */}
      <a
        href="https://wa.me"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative group w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-green-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-400/60 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/20"
        aria-label="Contact us on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping pointer-events-none"></span>
        <i className="fa-brands fa-whatsapp text-2xl group-hover:rotate-12 transition-transform"></i>
      </a>
    </div>
  );
}

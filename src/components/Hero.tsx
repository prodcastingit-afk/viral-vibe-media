interface HeroProps {
  onScrollToServices: () => void;
}

export default function Hero({ onScrollToServices }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden"
    >
      {/* Background neon ambient lighting & grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-purple-600/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/10 blur-[110px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto text-center z-10">
        {/* Top Tag badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-cyan-500/40 text-xs font-mono-tech uppercase tracking-widest text-cyan-300 mb-8 shadow-lg shadow-cyan-950/50">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>Next-Gen Web & Viral Social Media Growth</span>
        </div>

        {/* Company Name */}
        <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-6">
          <span className="block drop-shadow-sm">ViralVibe</span>
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent neon-text-blue">
            Media
          </span>
        </h1>

        {/* Headline Description */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-zinc-300 font-light leading-relaxed mb-10">
          We craft high-converting, lightning-fast digital storefronts and amplify your brand with
          unstoppable social reach — boasting{' '}
          <span className="text-cyan-300 font-semibold underline decoration-cyan-500/50 underline-offset-4">
            279k+ active followers
          </span>{' '}
          and{' '}
          <span className="text-purple-300 font-semibold underline decoration-purple-500/50 underline-offset-4">
            500k+ average views per video
          </span>
          .
        </p>

        {/* Main Navigation Elements/Buttons (Centered prominently as required) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14">
          {/* Button 1: Our Services */}
          <button
            id="hero-btn-our-services"
            onClick={onScrollToServices}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-600 text-black font-extrabold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <i className="fa-solid fa-layer-group text-lg"></i>
            <span>Our Services</span>
            <i className="fa-solid fa-arrow-down text-sm animate-bounce ml-1"></i>
          </button>

          {/* Button 2: Reach Us (WhatsApp) */}
          <a
            id="hero-btn-reach-us"
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-950 border-2 border-cyan-500/60 text-white font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.03] active:scale-[0.98]"
          >
            <i className="fa-brands fa-whatsapp text-xl text-emerald-400"></i>
            <span>Reach Us</span>
            <i className="fa-solid fa-arrow-up-right-from-square text-xs opacity-70"></i>
          </a>

          {/* Button 3: Our Social Media (Facebook) */}
          <a
            id="hero-btn-social-media"
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-950 border-2 border-purple-500/60 text-white font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:bg-purple-500/10 hover:border-purple-400 hover:text-purple-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.03] active:scale-[0.98]"
          >
            <i className="fa-brands fa-facebook text-xl text-blue-400"></i>
            <span>Our Social Media</span>
            <i className="fa-solid fa-arrow-up-right-from-square text-xs opacity-70"></i>
          </a>
        </div>

        {/* Quick highlight metrics pill row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-6 border-t border-zinc-900">
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-left hover:border-cyan-500/40 transition-colors">
            <div className="text-2xl font-black text-cyan-400 font-display">279k+</div>
            <div className="text-xs text-zinc-400 font-medium">Page Followers</div>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-left hover:border-purple-500/40 transition-colors">
            <div className="text-2xl font-black text-purple-400 font-display">500k+</div>
            <div className="text-xs text-zinc-400 font-medium">Avg Views / Video</div>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-left hover:border-blue-500/40 transition-colors">
            <div className="text-2xl font-black text-blue-400 font-display">1 Yr Free</div>
            <div className="text-xs text-zinc-400 font-medium">Domain Included</div>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 text-left hover:border-emerald-500/40 transition-colors">
            <div className="text-2xl font-black text-emerald-400 font-display">100%</div>
            <div className="text-xs text-zinc-400 font-medium">Dedicated Delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
}

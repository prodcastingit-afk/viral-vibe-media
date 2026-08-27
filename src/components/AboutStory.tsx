export default function AboutStory() {
  return (
    <section id="story" className="py-24 bg-black relative overflow-hidden">
      {/* Background neon ambient accents */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-80 h-80 bg-cyan-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-cyan-500/40 via-purple-500/30 to-transparent">
              <div className="rounded-[22px] bg-zinc-950 p-8 border border-zinc-800 relative overflow-hidden shadow-2xl">
                {/* Decorative icon header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-800">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <i className="fa-solid fa-code text-black text-xl font-black"></i>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono-tech uppercase tracking-widest text-cyan-400 block">
                      Founder Profile
                    </span>
                    <span className="text-sm font-bold text-white">JEE Aspirant & Developer</span>
                  </div>
                </div>

                {/* Core Pillars */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-start gap-3.5 hover:border-cyan-500/40 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                      <i className="fa-solid fa-gem text-xs"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">100% Honest Execution</h4>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Direct pricing, no hidden clauses, genuine follower base, and transparent deliverables.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-start gap-3.5 hover:border-purple-500/40 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                      <i className="fa-solid fa-fire text-xs"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Relentless Work Ethic</h4>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Balancing competitive JEE discipline with deep technical mastery and web craftsmanship.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-start gap-3.5 hover:border-blue-500/40 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                      <i className="fa-solid fa-rocket text-xs"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Results-Driven Growth</h4>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Websites built to sell, backed by organic exposure to 279k+ real followers.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Personal signature note */}
                <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                  <span>Founder & Lead Architect</span>
                  <span className="font-mono-tech text-cyan-400">ViralVibe Media</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Story Text Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-xs font-mono-tech uppercase tracking-widest text-purple-300 mb-4">
              <i className="fa-solid fa-book-open text-xs"></i>
              <span>Authenticity First</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400">Story</span>
            </h2>

            {/* The Transparent Narrative */}
            <div className="space-y-5 text-zinc-300 text-base sm:text-lg font-light leading-relaxed">
              <p>
                Behind <strong className="text-white font-semibold">ViralVibe Media</strong> is a journey rooted in grit, radical honesty, and pure passion. 
                ViralVibe Media is independently founded and operated by an <span className="text-cyan-300 font-medium">incredibly honest, passionate, and hardworking JEE Aspirant</span> dedicated to empowering brands and scaling their digital presences to new heights.
              </p>

              <p>
                The same rigorous analytical discipline, late-night problem-solving stamina, and relentless drive required for engineering entrance preparation are poured into every single website we build and every promotional campaign we orchestrate.
              </p>

              <p>
                In an industry crowded with inflated promises and hidden agency overheads, ViralVibe Media stands firmly on simple, uncompromising values:
                <strong className="text-white font-semibold"> direct founder communication, crystal-clear pricing in Rupees, lightning-fast turnaround, and genuine viral distribution</strong>.
              </p>

              <p className="text-zinc-400 text-sm sm:text-base border-l-2 border-cyan-400 pl-4 py-1 italic">
                &ldquo;When you collaborate with ViralVibe Media, you don't just get a service — you get a dedicated partner who treats your brand's growth with the utmost precision, integrity, and urgency.&rdquo;
              </p>
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold text-sm flex items-center gap-2 hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>Chat Directly on WhatsApp</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold text-sm flex items-center gap-2 hover:bg-zinc-800 hover:text-white transition-all"
              >
                <i className="fa-brands fa-facebook text-blue-400 text-base"></i>
                <span>Visit Facebook Page</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

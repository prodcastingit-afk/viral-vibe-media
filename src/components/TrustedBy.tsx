import { CLIENT_LOGOS } from '../data/content';

export default function TrustedBy() {
  return (
    <section id="clients" className="py-20 bg-black relative border-y border-zinc-900">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-cyan-600/5 blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30">
            Proven Track Record
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
            Companies That Trust Us
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Top brands, retail powerhouses, and educational institutions rely on ViralVibe Media for
            digital excellence and massive audience reach.
          </p>
        </div>

        {/* Client Badges / Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              id={`client-card-${client.id}`}
              className="group relative p-6 rounded-2xl bg-zinc-950/90 border border-zinc-800 transition-all duration-300 hover:border-cyan-400 hover:bg-zinc-900/90 hover:scale-[1.04] hover:shadow-xl hover:shadow-cyan-500/20 flex flex-col items-center justify-center text-center cursor-default"
            >
              {/* Neon accent top line on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"></div>

              {/* Logo Icon Badge */}
              <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 flex items-center justify-center mb-4 transition-all duration-300 shadow-inner">
                <i
                  className={`${client.icon} text-2xl text-zinc-400 group-hover:text-cyan-400 group-hover:scale-110 transition-all`}
                ></i>
              </div>

              {/* Company Name */}
              <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-wide group-hover:text-cyan-300 transition-colors">
                {client.name}
              </h3>

              {/* Category subtext */}
              <p className="text-xs text-zinc-400 font-mono-tech mt-1 group-hover:text-zinc-300">
                {client.category}
              </p>

              {/* Verified badge */}
              <div className="mt-3 flex items-center gap-1 text-[11px] text-emerald-400 font-medium opacity-80 group-hover:opacity-100">
                <i className="fa-solid fa-circle-check text-[10px]"></i>
                <span>Verified Partner</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust banner quote */}
        <div className="mt-10 p-4 rounded-xl bg-zinc-950 border border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <i className="fa-solid fa-shield-halved text-sm"></i>
            </span>
            <span className="text-xs sm:text-sm text-zinc-300">
              100% Guaranteed Transparency • Zero Fake Metrics • Authentic Organic Scale
            </span>
          </div>
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 underline underline-offset-4"
          >
            <span>Partner With Us</span>
            <i className="fa-solid fa-arrow-right text-[10px]"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

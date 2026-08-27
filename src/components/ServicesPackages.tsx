import { PACKAGES } from '../data/content';

export default function ServicesPackages() {
  return (
    <section id="services" className="py-24 bg-black relative border-t border-zinc-900">
      {/* Background glow lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-cyan-600/10 blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 shadow-sm shadow-cyan-950">
            Transparent Investment • Rapid Scaling
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mt-4 tracking-tight">
            Our Services & Packages
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mt-3">
            Choose the perfect engine to accelerate your online business. Clear upfront pricing in Rupees,
            zero hidden costs, and immediate founder-level WhatsApp communication.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => {
            const isPopular = pkg.isPopular;

            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-zinc-950 border-2 border-cyan-400 neon-glow-cyan lg:-translate-y-3 z-20 shadow-2xl'
                    : 'bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700 hover:shadow-xl hover:shadow-cyan-950/30'
                } p-8 sm:p-9`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-black font-extrabold text-xs uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg shadow-cyan-500/40 flex items-center gap-1.5 whitespace-nowrap">
                    <i className="fa-solid fa-crown text-[11px]"></i>
                    <span>{pkg.badge || 'MOST POPULAR'}</span>
                  </div>
                )}

                <div>
                  {/* Top Header: Icon & Category */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                        isPopular
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/40'
                          : pkg.accentColor === 'purple'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      <i className={`${pkg.icon} text-2xl`}></i>
                    </div>

                    <span className="font-mono-tech text-xs text-zinc-400 uppercase tracking-wider">
                      {pkg.id === 'only-website'
                        ? 'Web Development'
                        : pkg.id === 'combo-promo-website'
                        ? 'All-in-One Powerhouse'
                        : 'Viral Promotion'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-2">
                    {pkg.name}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Price Block */}
                  <div className="py-5 px-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 mb-8">
                    <div className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-1">
                      Fixed One-Time Fee
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-display font-black text-3xl sm:text-4xl ${
                          isPopular
                            ? 'text-cyan-300'
                            : pkg.accentColor === 'purple'
                            ? 'text-purple-300'
                            : 'text-blue-300'
                        }`}
                      >
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  {/* Bulleted Feature Pointers */}
                  <div className="space-y-4 mb-8">
                    <div className="text-xs font-mono-tech uppercase tracking-widest text-zinc-400 font-semibold">
                      What's Included:
                    </div>
                    <ul className="space-y-3.5">
                      {pkg.pointers.map((pointer, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isPopular
                                ? 'bg-cyan-500/20 text-cyan-400'
                                : pkg.accentColor === 'purple'
                                ? 'bg-purple-500/20 text-purple-400'
                                : 'bg-blue-500/20 text-blue-400'
                            }`}
                          >
                            <i className="fa-solid fa-check text-xs"></i>
                          </span>
                          <span className="leading-snug">{pointer}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Vibrant "Enquire Now" WhatsApp Button */}
                <div className="pt-4 border-t border-zinc-900">
                  <a
                    id={`enquire-btn-${pkg.id}`}
                    href={pkg.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-[0.98]'
                        : pkg.accentColor === 'purple'
                        ? 'bg-zinc-900 border-2 border-purple-500/70 text-purple-200 hover:bg-purple-600 hover:text-white hover:border-purple-400 shadow-md hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98]'
                        : 'bg-zinc-900 border-2 border-cyan-500/70 text-cyan-200 hover:bg-cyan-600 hover:text-black hover:border-cyan-400 shadow-md hover:shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                  >
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                    <span>Enquire Now</span>
                    <i className="fa-solid fa-arrow-right text-xs ml-1"></i>
                  </a>
                  <p className="text-[11px] text-center text-zinc-400 mt-2 font-mono-tech">
                    Pre-filled message: "{pkg.whatsappText}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extension Info Box */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <i className="fa-solid fa-boxes-stacked text-xl"></i>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white">
                Need more than 100 products for your website?
              </h4>
              <p className="text-zinc-400 text-sm mt-1">
                Flexible scaling anytime: Just{' '}
                <span className="text-cyan-300 font-semibold">Rs. 5,000 add-on</span> for every next{' '}
                <span className="text-white font-medium">50 products</span> uploaded, formatted, and optimized.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me?text=Hello%20ViralVibe%20Media,%20I%20want%20to%20calculate%20a%20custom%20package%20quote"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white hover:text-cyan-300 hover:border-cyan-400 text-sm font-semibold transition-colors flex items-center gap-2"
          >
            <i className="fa-brands fa-whatsapp text-emerald-400"></i>
            <span>Request Custom Quote</span>
          </a>
        </div>
      </div>
    </section>
  );
}

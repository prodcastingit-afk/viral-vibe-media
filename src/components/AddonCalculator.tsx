import { useState } from 'react';

export default function AddonCalculator() {
  const [packageType, setPackageType] = useState<'website' | 'combo'>('combo');
  const [productCount, setProductCount] = useState<number>(100);

  const basePrice = packageType === 'website' ? 20000 : 25000;
  const extraProducts = Math.max(0, productCount - 100);
  const extraTiers = Math.ceil(extraProducts / 50);
  const addonCost = extraTiers * 5000;
  const totalPrice = basePrice + addonCost;

  const packageName =
    packageType === 'website' ? 'Only Website' : 'Combo Promotion + Website';

  const customWaMessage = encodeURIComponent(
    `Hello ViralVibe Media, I would like to get the ${packageName} package with ${productCount} products (Total estimate: Rs. ${totalPrice.toLocaleString(
      'en-IN'
    )}).`
  );

  const customWaLink = `https://wa.me?text=${customWaMessage}`;

  return (
    <section className="py-16 bg-black relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800/80 p-8 sm:p-10 relative overflow-hidden shadow-2xl">
          {/* Subtle neon glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-600/10 blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                Interactive Estimate
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-2">
                Product Add-on & Package Calculator
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                First 100 products included • Just Rs. 5,000 for every extra 50 products
              </p>
            </div>

            {/* Package selector toggle */}
            <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800">
              <button
                onClick={() => setPackageType('website')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  packageType === 'website'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Only Website
              </button>
              <button
                onClick={() => setPackageType('combo')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  packageType === 'combo'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold shadow-md shadow-cyan-500/30'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Combo (Promo + Web)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Slider & Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-zinc-200">
                    Total Products Needed:
                  </label>
                  <span className="text-xl font-black text-cyan-400 font-display">
                    {productCount} Products
                  </span>
                </div>

                {/* Range Slider */}
                <input
                  type="range"
                  min="50"
                  max="400"
                  step="25"
                  value={productCount}
                  onChange={(e) => setProductCount(Number(e.target.value))}
                  className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />

                <div className="flex justify-between text-[11px] text-zinc-400 font-mono-tech mt-2">
                  <span>50 (Base)</span>
                  <span>100 (Included)</span>
                  <span>200</span>
                  <span>300</span>
                  <span>400+</span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs sm:text-sm">
                <div className="flex justify-between text-zinc-300">
                  <span>Base Package ({packageName}):</span>
                  <span className="font-mono-tech font-bold text-white">
                    Rs. {basePrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>
                    Extra Products ({extraProducts > 0 ? `${extraProducts} items` : 'None'}):
                  </span>
                  <span className="font-mono-tech font-bold text-cyan-400">
                    {extraProducts > 0
                      ? `+ Rs. ${addonCost.toLocaleString('en-IN')}`
                      : 'Included in Base Price'}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>1 Year Domain & Hosting:</span>
                  <span className="font-mono-tech text-emerald-400 font-semibold">FREE (Rs. 0)</span>
                </div>
              </div>
            </div>

            {/* Total Price & CTA Card */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-900 border border-cyan-500/30 text-center flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400">
                  Estimated Total
                </span>
                <div className="font-display font-black text-4xl sm:text-5xl text-white my-3 text-cyan-300 neon-text-blue">
                  Rs. {totalPrice.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-zinc-400">
                  Includes full setup, mobile responsiveness, and 1 year free domain.
                </p>
              </div>

              <a
                href={customWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold text-sm flex items-center justify-center gap-2 hover:from-cyan-300 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>Enquire This Exact Setup</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { MouseEvent } from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-black border-t border-zinc-900 pt-16 pb-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center p-[2px]">
                <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                  <i className="fa-solid fa-bolt text-cyan-400 text-sm"></i>
                </div>
              </div>
              <span className="font-display font-extrabold text-xl text-white tracking-tight">
                ViralVibe <span className="text-cyan-400">Media</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Empowering ambitious brands with ultra-modern websites and massive organic social reach.
              Run with radical honesty and unmatched dedication.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-blue-500 hover:bg-blue-600/20 transition-all"
                title="Facebook"
              >
                <i className="fa-brands fa-facebook-f text-xs"></i>
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500 hover:bg-emerald-600/20 transition-all"
                title="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp text-sm"></i>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleLinkClick(e, 'hero')}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Homepage
                </a>
              </li>
              <li>
                <a
                  href="#clients"
                  onClick={(e) => handleLinkClick(e, 'clients')}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Companies That Trust Us
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  onClick={(e) => handleLinkClick(e, 'story')}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Our Story (Founder Narrative)
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Services & Packages
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="hover:text-cyan-400 transition-colors"
                >
                  FAQ & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Packages */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Our Packages
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="https://wa.me?text=I%20am%20interested%20in%20the%20Only%20Website%20Package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center justify-between"
                >
                  <span>Only Website</span>
                  <span className="font-mono-tech text-zinc-400 text-xs">Rs. 20,000</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me?text=I%20am%20interested%20in%20the%20Combo%20Promotion%20%2B%20Website%20Package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors flex items-center justify-between"
                >
                  <span>Combo Promotion + Web</span>
                  <span className="font-mono-tech text-cyan-400 text-xs">Rs. 25,000</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me?text=I%20am%20interested%20in%20the%20Only%20Promotion%20Package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors flex items-center justify-between"
                >
                  <span>Only Promotion</span>
                  <span className="font-mono-tech text-zinc-400 text-xs">Rs. 20,000</span>
                </a>
              </li>
              <li className="pt-1 text-[11px] text-zinc-400">
                Extension: Rs. 5,000 add-on / 50 products
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Socials */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center gap-3 hover:border-emerald-500/50 hover:bg-emerald-950/10 transition-all text-zinc-300 hover:text-white"
              >
                <i className="fa-brands fa-whatsapp text-emerald-400 text-lg"></i>
                <div>
                  <div className="text-[11px] text-zinc-400 font-mono-tech">WhatsApp Direct</div>
                  <div className="font-semibold text-white">Message Founder</div>
                </div>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center gap-3 hover:border-blue-500/50 hover:bg-blue-950/10 transition-all text-zinc-300 hover:text-white"
              >
                <i className="fa-brands fa-facebook text-blue-400 text-lg"></i>
                <div>
                  <div className="text-[11px] text-zinc-400 font-mono-tech">Facebook Page</div>
                  <div className="font-semibold text-white">279k+ Followers</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            © {new Date().getFullYear()} <span className="text-zinc-300 font-medium">ViralVibe Media</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>Built with precision for ambitious brands</span>
            <span>•</span>
            <span className="text-cyan-400 font-mono-tech">High-Conversion Agency</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState, useEffect, MouseEvent } from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-lg shadow-cyan-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center p-[2px] shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-400/50 transition-all">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                <i className="fa-solid fa-bolt text-cyan-400 text-lg group-hover:scale-110 transition-transform"></i>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                ViralVibe <span className="text-cyan-400">Media</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono-tech">
                Web & Growth Agency
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="text-sm font-medium text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#clients"
              onClick={(e) => handleLinkClick(e, 'clients')}
              className="text-sm font-medium text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Clients
            </a>
            <a
              href="#story"
              onClick={(e) => handleLinkClick(e, 'story')}
              className="text-sm font-medium text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Our Story
            </a>
            <a
              href="#services"
              onClick={(e) => handleLinkClick(e, 'services')}
              className="text-sm font-medium text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Services & Packages
            </a>
            <a
              href="#faq"
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="text-sm font-medium text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-600/10 transition-all"
              title="Our Facebook"
            >
              <i className="fa-brands fa-facebook-f text-sm"></i>
            </a>

            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold text-sm hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
              <span>Reach Us</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
              title="Reach WhatsApp"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 p-5 rounded-2xl bg-zinc-950/95 border border-cyan-500/30 backdrop-blur-xl shadow-2xl space-y-4">
            <div className="flex flex-col space-y-3 font-medium text-sm">
              <a
                href="#hero"
                onClick={(e) => handleLinkClick(e, 'hero')}
                className="px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400"
              >
                Home
              </a>
              <a
                href="#clients"
                onClick={(e) => handleLinkClick(e, 'clients')}
                className="px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400"
              >
                Companies That Trust Us
              </a>
              <a
                href="#story"
                onClick={(e) => handleLinkClick(e, 'story')}
                className="px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400"
              >
                Our Story
              </a>
              <a
                href="#services"
                onClick={(e) => handleLinkClick(e, 'services')}
                className="px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400"
              >
                Services & Packages
              </a>
              <a
                href="#faq"
                onClick={(e) => handleLinkClick(e, 'faq')}
                className="px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-cyan-400"
              >
                FAQ
              </a>
            </div>

            <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2.5">
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold text-sm shadow-lg shadow-cyan-500/20"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>Reach Us on WhatsApp</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-sm"
              >
                <i className="fa-brands fa-facebook-f text-blue-400"></i>
                <span>Our Social Media (Facebook)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

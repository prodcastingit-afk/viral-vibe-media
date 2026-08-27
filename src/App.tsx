import { useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import AboutStory from './components/AboutStory';
import ServicesPackages from './components/ServicesPackages';
import AddonCalculator from './components/AddonCalculator';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black relative">
      {/* Top Navbar */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onScrollToServices={() => scrollToSection('services')} />

        {/* 2. Trusted By / Client Logos Section */}
        <TrustedBy />

        {/* 3. About Us / Our Story Section */}
        <AboutStory />

        {/* 4. Services & Packages Section */}
        <ServicesPackages />

        {/* 5. Interactive Package Add-on Calculator */}
        <AddonCalculator />

        {/* 6. FAQ Section */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}

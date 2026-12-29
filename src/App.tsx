import React, { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollNarrative } from './components/ScrollNarrative';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutProcessSection } from './components/AboutProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const scrollToContact = useCallback((serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#B8C2CC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[2px] focus:bg-[#3D5A80] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#B8C2CC]"
      >
        Skip to content
      </a>

      <Navbar onStartProject={() => scrollToContact()} />

      <main id="main-content">
        <ScrollNarrative onStartProject={() => scrollToContact()} />
        <PortfolioSection />
        <ServicesSection onInquireService={(title) => scrollToContact(title)} />
        <AboutProcessSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}

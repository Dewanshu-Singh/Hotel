import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProgrammesSection from './components/ProgrammesSection';
import WhyChooseSection from './components/WhyChooseSection';
import FacilitiesSection from './components/FacilitiesSection';
import PlacementsSection from './components/PlacementsSection';
import AdmissionsSection from './components/AdmissionsSection';
import FaqAndContactSection from './components/FaqAndContactSection';
import Footer from './components/Footer';
import { PROGRAMMES } from './data/hmctData';

export default function App() {
  const [selectedProgramme, setSelectedProgramme] = useState('');
  const [showMobileApply, setShowMobileApply] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowMobileApply(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleApplyRedirect = (programmeInput = '') => {
    if (programmeInput) {
      const matched = PROGRAMMES.find(
        (p) =>
          p.title.toLowerCase() === programmeInput.toLowerCase() ||
          p.code.toLowerCase() === programmeInput.toLowerCase()
      );
      setSelectedProgramme(matched ? matched.title : programmeInput);
    }

    const formContainer = document.getElementById('hero-apply-form');
    if (formContainer) {
      formContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        document.getElementById('hero-apply-name')?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar onApplyClick={() => handleApplyRedirect('')} />

      <main className="flex-1">
        <Hero preselectedProgramme={selectedProgramme} onApplyClick={() => handleApplyRedirect('')} />
        <AboutSection />
        <ProgrammesSection onApplyClick={handleApplyRedirect} />
        <WhyChooseSection />
        <FacilitiesSection />
        <PlacementsSection />
        <AdmissionsSection onApplyClick={handleApplyRedirect} />
        <FaqAndContactSection onApplyClick={() => handleApplyRedirect('')} />
      </main>

      <Footer />

      {/* Mobile Floating Quick-Apply Pill (Visible only after scrolling down on mobile) */}
      <button
        type="button"
        onClick={() => handleApplyRedirect('')}
        className={`fixed bottom-4 right-4 z-40 sm:hidden inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl shadow-blue-600/35 ring-2 ring-white/80 transition-all duration-300 active:scale-95 ${
          showMobileApply
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        Apply Now
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </div>
  );
}

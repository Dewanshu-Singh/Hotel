import React, { useState } from 'react';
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
    </div>
  );
}

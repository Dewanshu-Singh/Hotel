import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About School', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Why HMCT', href: '#why-hmct' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Placements', href: '#placements' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'FAQ', href: '#faqs' },
];

export default function Navbar({ onApplyClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md border-b border-slate-200/80' : 'border-b border-slate-200/70'
      }`}
    >
      <nav className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 py-2 sm:py-2.5 sm:px-8 lg:px-12">
        {/* Left University & Accreditation Logos (Clean Responsive Widths, Zero Dead Scale Gap) */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-5 shrink-0"
          aria-label="Suresh Gyan Vihar University Home"
        >
          <div className="h-10 w-[104px] sm:h-12 sm:w-[132px] overflow-hidden flex items-center justify-center">
            <img
              src="/images/logo2.png"
              alt="Suresh Gyan Vihar University"
              className="h-[100px] w-[100px] sm:h-[126px] sm:w-[126px] max-w-none object-contain"
            />
          </div>

          <span className="h-6 sm:h-7 w-px bg-slate-200" aria-hidden="true" />

          <div className="flex items-center gap-2 sm:gap-5">
            <div className="h-9 w-[74px] sm:h-10 sm:w-[98px] overflow-hidden flex items-center justify-center">
              <img
                src="/images/naac.png"
                alt="NAAC Grade A+"
                className="h-[44px] sm:h-[56px] w-auto max-w-none object-contain"
              />
            </div>
            <div className="h-9 w-[34px] sm:h-10 sm:w-[44px] overflow-hidden flex items-center justify-center">
              <img
                src="/images/nirf.png"
                alt="NIRF Ranked"
                className="h-[27px] sm:h-[34px] w-auto max-w-none object-contain"
              />
            </div>
          </div>
        </a>

        {/* Center Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] xl:text-sm font-medium text-slate-700 transition-colors hover:text-[#2563EB] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Solid Blue CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onApplyClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer with Smooth Entrance */}
      {mobileOpen && (
        <div className="animate-drawer lg:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-xl">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#2563EB] active:scale-[0.99]"
              >
                <span>{link.label}</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onApplyClick();
              }}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 active:scale-[0.98]"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

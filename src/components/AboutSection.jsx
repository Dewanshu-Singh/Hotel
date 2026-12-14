import React, { useState, useEffect, useRef } from 'react';
import {
  Utensils,
  Wine,
  ConciergeBell,
  BedDouble,
  ShieldCheck,
  BookOpenCheck,
  Globe2,
  Sparkles,
  Camera,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { ABOUT_CONTENT } from '../data/hmctData';

const ICONS = {
  'food-production': Utensils,
  'fnb-service': Wine,
  'front-office': ConciergeBell,
  accommodation: BedDouble,
};

const AREA_IMAGES = {
  'food-production': '/images/Chef%20Session%202.jpg',
  'fnb-service': '/images/Cake%20Mixing%201.jpg',
  'front-office': '/images/Front%20office%20lab.jpeg',
  accommodation: '/images/Housekeeping%20Lab.jpg',
};

const CAMPUS_HIGHLIGHTS = [
  {
    src: '/images/Chef%20session%201.jpg',
    label: 'Culinary Prep & Live Chef Training',
    tag: 'Culinary Lab',
    category: 'Culinary & Bakery',
    sub: 'Mise en place & spice mastery in HMCT Kitchen',
  },
  {
    src: '/images/Cake%20Icing%201.jpg',
    label: 'Bakery & Cake Icing Workshop',
    tag: 'Bakery Arts',
    category: 'Culinary & Bakery',
    sub: 'Creative confectionery & dessert presentation',
  },
  {
    src: '/images/Cake%20Mixing%202.jpg',
    label: 'Annual Cake Mixing Ceremony',
    tag: 'Campus Tradition',
    category: 'Culinary & Bakery',
    sub: 'Festive hospitality celebration at SGVU',
  },
  {
    src: '/images/NV%201.jpg',
    label: 'Novotel 5-Star Hotel Industrial Visit',
    tag: 'Industry Visit',
    category: 'Hotel Visits & Labs',
    sub: 'On-site exposure to luxury hotel operations',
  },
  {
    src: '/images/NV%202.jpg',
    label: 'Executive Chef Interaction at Novotel',
    tag: 'Live Mentoring',
    category: 'Hotel Visits & Labs',
    sub: 'Commercial kitchen briefing by hotel leaders',
  },
  {
    src: '/images/WhatsApp%20Image%202026-08-26%20at%201.38.49%20PM.jpeg',
    label: 'Flower Arrangement & Housekeeping Lab',
    tag: 'Accommodation Ops',
    category: 'Hotel Visits & Labs',
    sub: 'Hands-on floral styling & guestroom aesthetics',
  },
];

const PILLAR_TABS = [
  {
    id: 'aicte',
    label: 'AICTE Approved',
    icon: ShieldCheck,
    paraIndex: 1,
    badge: 'Recognised Technical Standards',
  },
  {
    id: 'approach',
    label: 'Learning Approach',
    icon: BookOpenCheck,
    paraIndex: 2,
    badge: 'Classroom + Lab + Field',
  },
  {
    id: 'global',
    label: 'Industry Readiness',
    icon: Globe2,
    paraIndex: 3,
    badge: 'National & International',
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(PILLAR_TABS[0].id);
  const [activeAreaId, setActiveAreaId] = useState(ABOUT_CONTENT.operationalAreas[0].id);
  const [galleryFilter, setGalleryFilter] = useState('All Moments');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  const visibleHighlights =
    galleryFilter === 'All Moments'
      ? CAMPUS_HIGHLIGHTS
      : CAMPUS_HIGHLIGHTS.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % visibleHighlights.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + visibleHighlights.length) % visibleHighlights.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleHighlights.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentTab = PILLAR_TABS.find((t) => t.id === activeTab) || PILLAR_TABS[0];
  const CurrentTabIcon = currentTab.icon;
  const activeArea =
    ABOUT_CONTENT.operationalAreas.find((a) => a.id === activeAreaId) ||
    ABOUT_CONTENT.operationalAreas[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Interactive Narrative Column */}
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              {ABOUT_CONTENT.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold leading-tight text-[#0F172A]">
              {ABOUT_CONTENT.heading}
            </h2>

            {/* Concise Opening Lead */}
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              {ABOUT_CONTENT.paragraphs[0]}
            </p>

            {/* Interactive Pill Tabs */}
            <div className="mt-7">
              <div className="flex flex-wrap gap-2">
                {PILLAR_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/20 -translate-y-0.5'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-200 hover:text-[#2563EB]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content Card */}
              <div
                key={currentTab.id}
                className="animate-tab-in mt-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
                    <CurrentTabIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {currentTab.badge}
                    </span>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700">
                      {ABOUT_CONTENT.paragraphs[currentTab.paraIndex]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Vision Footer Pill */}
            <div className="mt-5 flex items-start gap-3.5 rounded-3xl border border-slate-200/80 bg-white/80 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-white mt-0.5">
                <ShieldCheck className="h-4 w-4 text-[#60A5FA]" />
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                <span className="font-bold text-[#0F172A]">Our Mission: </span>
                {ABOUT_CONTENT.closing}
              </p>
            </div>
          </div>

          {/* Right Visual Interactive Four Operational Areas Showcase */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 sm:p-7 shadow-lg shadow-slate-200/50">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                    Core Curriculum · Interactive Preview
                  </span>
                  <h3 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                    Four Major Operational Areas
                  </h3>
                </div>
                <span className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-extrabold text-[#2563EB]">
                  04
                </span>
              </div>

              {/* Crystal Clear Preloaded Photo Preview (Zero Blank Flash on Hover) */}
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-[#F8FAFC]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {ABOUT_CONTENT.operationalAreas.map((area) => {
                    const isShown = area.id === activeArea.id;
                    return (
                      <img
                        key={area.id}
                        src={AREA_IMAGES[area.id]}
                        alt={area.title}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                          isShown ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="p-4 sm:p-5 bg-white border-t border-slate-100">
                  <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                    <div className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {activeArea.title}
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#2563EB]">
                      {activeArea.subtitle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {activeArea.description}
                  </p>
                </div>
              </div>

              {/* 4 Interactive Selector Tiles */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ABOUT_CONTENT.operationalAreas.map((area, index) => {
                  const Icon = ICONS[area.id] || Utensils;
                  const isActive = area.id === activeAreaId;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setActiveAreaId(area.id)}
                      onMouseEnter={() => setActiveAreaId(area.id)}
                      className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#2563EB] bg-blue-50/70 shadow-sm -translate-y-0.5'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-blue-200 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-white text-[#2563EB] shadow-xs group-hover:bg-[#2563EB] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-bold text-[#0F172A]">
                            {area.title}
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              isActive ? 'text-[#2563EB]' : 'text-slate-400'
                            }`}
                          >
                            0{index + 1}
                          </span>
                        </div>
                        <div className="truncate text-[11px] font-medium text-slate-500">
                          {area.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Real SGVU HMCT Campus & Practical Gallery Strip */}
        <div
          className={`mt-16 transition-all duration-700 delay-300 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-md shadow-blue-600/25">
                <Camera className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Hands-On Training in Action
                </div>
                <h3 className="text-lg sm:text-2xl font-extrabold text-[#0F172A]">
                  Real Glimpses from SGVU HMCT Labs, Workshops &amp; Hotel Visits
                </h3>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-slate-200 bg-white p-1 self-start shadow-xs">
              {['All Moments', 'Culinary & Bakery', 'Hotel Visits & Labs'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setGalleryFilter(tab);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    galleryFilter === tab
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Horizontal Snap Carousel + Desktop 3-Col Grid */}
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {visibleHighlights.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                style={{ transitionDelay: inView ? `${idx * 75}ms` : '0ms' }}
                className={`group relative w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none flex flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-900/10 active:scale-[0.98] cursor-pointer ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Image Wrapper */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />

                  {/* Subtle Hover Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top-Left Glass Category Pill */}
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F172A] shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    {photo.tag}
                  </span>

                  {/* Bottom-Right Interactive Preview Pill */}
                  <span className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                </div>

                {/* Card Body */}
                <div className="relative flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A] leading-snug transition-colors group-hover:text-[#2563EB]">
                        {photo.label}
                      </h4>
                      <span className="shrink-0 text-xs font-extrabold text-slate-300 transition-colors group-hover:text-[#2563EB]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                      {photo.sub}
                    </p>
                  </div>

                  {/* Animated Bottom Cobalt Accent Bar */}
                  <div className="mt-4 h-0.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500 ease-out group-hover:w-full" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox Viewer */}
      {lightboxIdx !== null && visibleHighlights[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Campus Photo Preview"
        >
          <div
            className="animate-tab-in relative w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A]/75 text-white backdrop-blur-md transition hover:bg-[#2563EB] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-slate-900">
              <img
                src={visibleHighlights[lightboxIdx].src}
                alt={visibleHighlights[lightboxIdx].label}
                className="h-full w-full object-contain bg-slate-950"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visibleHighlights.length) % visibleHighlights.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F172A] shadow-lg transition hover:bg-[#2563EB] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visibleHighlights.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F172A] shadow-lg transition hover:bg-[#2563EB] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {visibleHighlights[lightboxIdx].tag}
                </span>
                <h4 className="text-lg font-extrabold text-[#0F172A]">
                  {visibleHighlights[lightboxIdx].label}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600">
                  {visibleHighlights[lightboxIdx].sub}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {lightboxIdx + 1} / {visibleHighlights.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

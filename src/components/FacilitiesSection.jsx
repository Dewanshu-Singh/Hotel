import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { FACILITIES } from '../data/hmctData';

const IMAGE_MAP = {
  culinary: '/images/Chef%20Session%202.jpg',
  fnb: '/images/Cake%20Mixing%201.jpg',
  frontOffice: '/images/Front%20office%20lab.jpeg',
  housekeeping: '/images/Housekeeping%20Lab.jpg',
};

export default function FacilitiesSection() {
  const facilitiesWithImages = FACILITIES.map((f) => {
    if (f.id === 'housekeeping-lab' || f.id === 'laundry-facility') {
      return { ...f, image: IMAGE_MAP.housekeeping };
    }
    return { ...f, image: IMAGE_MAP[f.imageKey] || IMAGE_MAP.culinary };
  });

  const [activeId, setActiveId] = useState(facilitiesWithImages[0].id);
  const activeFacility =
    facilitiesWithImages.find((f) => f.id === activeId) || facilitiesWithImages[0];

  return (
    <section
      id="facilities"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-24 text-[#0F172A]"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
              Infrastructure &amp; Training Facilities
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Learning by Doing – Professional Training Laboratories
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600">
            The School provides practical training facilities that simulate professional hotel environments.
          </p>
        </div>

        {/* Interactive Showcase (Mobile: Preview Top + Horizontal Swipe Tabs | Desktop: Left Tabs + Right Preview) */}
        <div className="mt-10 sm:mt-12 flex flex-col-reverse gap-5 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch">
          {/* Left Selector Tabs (Swipeable strip on mobile, stacked list on desktop) */}
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:overflow-visible lg:pb-0">
            {facilitiesWithImages.map((facility, idx) => {
              const isActive = facility.id === activeId;
              return (
                <button
                  key={facility.id}
                  type="button"
                  onClick={() => setActiveId(facility.id)}
                  onMouseEnter={() => setActiveId(facility.id)}
                  className={`group w-[74vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none text-left rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer border active:scale-[0.98] ${
                    isActive
                      ? 'bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] border-blue-500 text-white shadow-lg shadow-blue-600/20 lg:-translate-y-0.5'
                      : 'bg-white border-slate-200/90 text-[#0F172A] hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-blue-100' : 'text-[#2563EB]'
                      }`}
                    >
                      0{idx + 1} · {facility.tag}
                    </span>
                    {isActive && <Sparkles className="h-4 w-4 text-white" />}
                  </div>
                  <h3
                    className={`mt-1.5 text-lg sm:text-xl font-bold ${
                      isActive ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {facility.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs sm:text-sm line-clamp-2 ${
                      isActive ? 'text-blue-50' : 'text-slate-600'
                    }`}
                  >
                    {facility.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Preview Card */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-xl shadow-slate-200/60">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              {facilitiesWithImages.map((facility) => {
                const isShown = facility.id === activeFacility.id;
                return (
                  <img
                    key={facility.id}
                    src={facility.image}
                    alt={facility.title}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                      isShown ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}
              <div className="absolute top-4 left-4 z-20 rounded-full bg-white/95 border border-slate-200/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] shadow-sm">
                {activeFacility.tag}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  {activeFacility.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {activeFacility.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5">
                {activeFacility.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] border border-blue-100"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

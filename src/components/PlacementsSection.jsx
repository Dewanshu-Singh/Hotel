import React, { useState, useEffect, useRef } from 'react';
import {
  Briefcase,
  Building,
  Plane,
  Ship,
  Globe2,
  ConciergeBell,
  BedDouble,
  ChefHat,
  Wine,
  Sparkles,
} from 'lucide-react';
import { PLACEMENTS } from '../data/hmctData';

const ROLE_ICONS = [ConciergeBell, BedDouble, ChefHat, Wine, Briefcase, Plane];
const SECTOR_ICONS = [Building, Globe2, Plane, Ship, Briefcase];

export default function PlacementsSection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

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

  return (
    <section
      id="placements"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#172554] py-20 sm:py-24"
    >
      {/* Rich Radial Cobalt Glow Shade (Zero GPU Blur Lag) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.25),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className={`max-w-3xl transition-all duration-500 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-200 border border-white/20">
            <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
            {PLACEMENTS.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            {PLACEMENTS.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-blue-100">{PLACEMENTS.intro}</p>
        </div>

        {/* Part 1: Potential Career Opportunities (6-Card Interactive Grid) */}
        <div className="mt-12">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Career Pathways
            </span>
            <h3 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-white">
              Potential Career Opportunities by Department
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLACEMENTS.careerRoles.map((row, idx) => {
              const Icon = ROLE_ICONS[idx % ROLE_ICONS.length];
              const roleList = row.roles.split(',').map((r) => r.trim());
              return (
                <div
                  key={row.department}
                  style={{ transitionDelay: inView ? `${idx * 60}ms` : '0ms' }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/80 bg-white p-6 shadow-xl shadow-slate-950/25 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-950/40 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {/* Smooth Opacity Bright Royal Cobalt Gradient Hover Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#3B82F6] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-white/15 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xl font-extrabold text-slate-300 transition-colors duration-300 group-hover:text-white/30">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="mt-4 text-lg sm:text-xl font-extrabold text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                      {row.department}
                    </h4>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {roleList.map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition-colors duration-300 group-hover:border-white/20 group-hover:bg-white/15 group-hover:text-white"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Animated Bottom Bar */}
                  <div className="relative z-10 mt-5 h-0.5 w-full overflow-hidden rounded-full bg-slate-200/70 transition-colors duration-300 group-hover:bg-white/20">
                    <div className="h-full w-0 rounded-full bg-[#2563EB] transition-all duration-500 ease-out group-hover:w-full group-hover:bg-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Top Recruiting Sectors & Hospitality Brands */}
        <div
          className={`mt-14 rounded-[28px] border border-white/80 bg-white p-6 sm:p-8 shadow-xl shadow-slate-950/25 transition-all duration-700 delay-200 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Global &amp; National Recruiters
            </span>
            <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Top Recruiting Sectors &amp; Hospitality Brands
            </h3>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PLACEMENTS.recruitingSectors.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              return (
                <div
                  key={sector.category}
                  className="animate-tab-in group rounded-[22px] border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-base font-extrabold text-[#0F172A]">
                      {sector.category}
                    </h4>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {sector.brands.map((brand) => (
                      <span
                        key={brand}
                        className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-slate-700 transition-colors group-hover:border-blue-100 group-hover:bg-blue-50/70 group-hover:text-[#1D4ED8]"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

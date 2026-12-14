import React, { useState, useEffect, useRef } from 'react';
import {
  ChefHat,
  Building2,
  Award,
  Briefcase,
  Sparkles,
  Compass,
  GraduationCap,
  Flame,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/hmctData';

const ICON_MAP = {
  ChefHat,
  Building2,
  Award,
  Briefcase,
  Sparkles,
  Compass,
  GraduationCap,
  Flame,
};

export default function WhyChooseSection() {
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-hmct"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F172A] py-20 sm:py-24"
    >
      {/* Kitchen Lab Background Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/Kitchen%20lab%20pics.jpeg"
          alt="SGVU HMCT Kitchen Lab Practical Session"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/78 via-[#0F172A]/62 to-[#0F172A]/82" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-500 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F172A]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-200">
            <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
            Why Choose HMCT at SGVU?
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-white drop-shadow-sm">
            Industry-oriented education with practical learning at its core.
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Award;
            return (
              <div
                key={pillar.number}
                style={{ transitionDelay: inView ? `${idx * 65}ms` : '0ms' }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-[26px] border border-white/80 bg-white p-4 sm:p-6 shadow-xl shadow-slate-950/20 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/30 active:scale-[0.98] ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Smooth Opacity-Based Royal Blue Gradient Hover Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-blue-50 text-[#2563EB] shadow-xs transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-3 group-hover:bg-white/15 group-hover:text-white">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="text-lg sm:text-2xl font-extrabold text-slate-200 transition-colors duration-500 ease-out group-hover:text-white/30">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-3.5 sm:mt-5 text-sm sm:text-lg font-extrabold text-[#0F172A] transition-colors duration-500 ease-out group-hover:text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 transition-colors duration-500 ease-out group-hover:text-blue-50">
                    {pillar.description}
                  </p>
                </div>

                {/* Animated Bottom Accent Sweep */}
                <div className="relative z-10 mt-5 h-0.5 w-full overflow-hidden rounded-full bg-slate-100 transition-colors duration-500 group-hover:bg-white/20">
                  <div className="h-full w-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500 ease-out group-hover:w-full group-hover:from-white group-hover:to-blue-200" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

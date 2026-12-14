import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardCheck,
  ArrowRight,
  IndianRupee,
  GraduationCap,
  Clock,
  FileText,
  BadgeCheck,
  FolderCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ADMISSIONS_DATA } from '../data/hmctData';

const STEP_ICONS = [FileText, BadgeCheck, FolderCheck, CheckCircle2];

export default function AdmissionsSection({ onApplyClick }) {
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
      id="admissions"
      ref={sectionRef}
      className="bg-[#F8FAFC] py-20 sm:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          className={`max-w-3xl transition-all duration-500 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
            <Sparkles className="h-3.5 w-3.5" />
            {ADMISSIONS_DATA.eyebrow} &amp; Fee Structure
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            {ADMISSIONS_DATA.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600">{ADMISSIONS_DATA.intro}</p>
        </div>

        {/* Part 1: Eligibility & Fee Structure Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ADMISSIONS_DATA.programmesTable.map((row, idx) => (
            <div
              key={row.programme}
              style={{ transitionDelay: inView ? `${idx * 75}ms` : '0ms' }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/15 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Smooth Opacity Royal Blue Gradient Hover Overlay */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB] transition-colors duration-300 group-hover:border-white/20 group-hover:bg-white/15 group-hover:text-white">
                    <Clock className="h-3.5 w-3.5" />
                    {row.duration}
                  </span>
                  <span className="text-xl font-extrabold text-slate-200 transition-colors duration-300 group-hover:text-white/30">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                  {row.programme}
                </h3>

                <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/10">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-600 transition-colors duration-300 group-hover:text-blue-100">
                      <GraduationCap className="h-4 w-4 text-[#2563EB] transition-colors duration-300 group-hover:text-blue-200" />
                      Eligibility
                    </span>
                    <span className="font-semibold text-right text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                      {row.eligibility}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 text-sm border-t border-slate-200/70 pt-2.5 group-hover:border-white/15">
                    <span className="flex items-center gap-2 text-slate-600 transition-colors duration-300 group-hover:text-blue-100">
                      <IndianRupee className="h-4 w-4 text-[#2563EB] transition-colors duration-300 group-hover:text-blue-200" />
                      Tuition Fee
                    </span>
                    <span className="font-extrabold text-[#2563EB] transition-colors duration-300 group-hover:text-white">
                      ₹{row.fee}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onApplyClick(row.programme)}
                className="relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-50 px-5 py-3 text-sm font-bold text-[#2563EB] transition-all duration-300 group-hover:bg-white group-hover:text-[#1D4ED8] group-hover:shadow-md cursor-pointer"
              >
                Apply Now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-slate-500">{ADMISSIONS_DATA.tableNote}</p>

        {/* Part 2: 4-Step Admission Process Timeline */}
        <div className="mt-16">
          <div
            className={`transition-all duration-500 delay-150 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
              <ClipboardCheck className="h-3.5 w-3.5" />
              {ADMISSIONS_DATA.processHeading}
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {ADMISSIONS_DATA.processSubheading}
            </h3>
          </div>

          <div className="relative mt-8">
            {/* Subtle Connecting Line on Desktop */}
            <div
              className="pointer-events-none hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ADMISSIONS_DATA.steps.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <div
                    key={item.step}
                    style={{ transitionDelay: inView ? `${200 + idx * 75}ms` : '0ms' }}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/15 ${
                      inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                  >
                    {/* Smooth Opacity Royal Blue Gradient Hover Overlay */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm shadow-blue-600/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-white/15">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563EB] transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white">
                          {item.step}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] transition-colors duration-300 group-hover:text-blue-200">
                          {item.label}
                        </span>
                        <span className="text-lg font-extrabold text-slate-200 transition-colors duration-300 group-hover:text-white/25">
                          0{idx + 1}
                        </span>
                      </div>

                      <h4 className="mt-1 text-lg font-extrabold text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 transition-colors duration-300 group-hover:text-blue-50">
                        {item.description}
                      </p>
                    </div>

                    {/* Animated Bottom Sweep */}
                    <div className="relative z-10 mt-5 h-0.5 w-full overflow-hidden rounded-full bg-slate-100 transition-colors duration-300 group-hover:bg-white/20">
                      <div className="h-full w-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500 ease-out group-hover:w-full group-hover:from-white group-hover:to-blue-200" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

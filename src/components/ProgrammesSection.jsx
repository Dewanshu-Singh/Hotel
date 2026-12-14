import React, { useState, useEffect, useRef } from 'react';
import { Clock, GraduationCap, IndianRupee, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { PROGRAMMES } from '../data/hmctData';

export default function ProgrammesSection({ onApplyClick }) {
  const [filter, setFilter] = useState('All');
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

  const filtered =
    filter === 'All' ? PROGRAMMES : PROGRAMMES.filter((p) => p.level === filter);

  return (
    <section
      id="programmes"
      ref={sectionRef}
      className="bg-[#F8FAFC] py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between transition-all duration-500 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
              Academic Programmes
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Programmes Offered
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Industry-aligned undergraduate and postgraduate pathways combining culinary science, hotel operations, and hospitality leadership.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 self-start shadow-xs">
            {['All', 'Undergraduate', 'Postgraduate'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  filter === tab
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Uniform Programme Cards with Smooth Opacity-Interpolated Blue Gradient Hover */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-3">
          {filtered.map((prog, idx) => {
            const isAicte = prog.id === 'bhmct';
            return (
              <div
                key={prog.id}
                style={{ transitionDelay: inView ? `${idx * 75}ms` : '0ms' }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-5 sm:p-8 text-[#0F172A] shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-blue-500/80 hover:shadow-2xl hover:shadow-blue-900/20 active:scale-[0.99] ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {/* Smooth Hardware-Accelerated Blue Gradient Layer */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] transition-colors duration-500 ease-out group-hover:border-white/25 group-hover:bg-white/15 group-hover:text-white">
                      {isAicte && <ShieldCheck className="h-3.5 w-3.5" />}
                      {prog.badge}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 transition-colors duration-500 ease-out group-hover:text-blue-100">
                      {prog.level}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-extrabold leading-snug text-[#0F172A] transition-colors duration-500 ease-out group-hover:text-white">
                    {prog.title}
                  </h3>

                  {/* Key Metrics */}
                  <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-colors duration-500 ease-out group-hover:border-white/15 group-hover:bg-white/10">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-600 transition-colors duration-500 ease-out group-hover:text-blue-100">
                        <Clock className="h-4 w-4 text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-blue-200" />
                        Duration
                      </span>
                      <span className="font-semibold text-[#0F172A] transition-colors duration-500 ease-out group-hover:text-white">
                        {prog.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex items-center gap-2 shrink-0 text-slate-600 transition-colors duration-500 ease-out group-hover:text-blue-100">
                        <GraduationCap className="h-4 w-4 text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-blue-200" />
                        Eligibility
                      </span>
                      <span className="font-semibold text-right text-[#0F172A] transition-colors duration-500 ease-out group-hover:text-white">
                        {prog.eligibility}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-600 transition-colors duration-500 ease-out group-hover:text-blue-100">
                        <IndianRupee className="h-4 w-4 text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-blue-200" />
                        Annual Fee
                      </span>
                      <span className="font-bold text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-white">
                        ₹{prog.fees}
                      </span>
                    </div>
                  </div>

                  {/* Focus */}
                  <div className="mt-5 sm:mt-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-blue-200">
                      Programme Focus
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-500 ease-out group-hover:text-blue-50">
                      {prog.focus}
                    </p>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {prog.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] transition-colors duration-500 ease-out group-hover:text-blue-200" />
                        <span className="text-slate-700 transition-colors duration-500 ease-out group-hover:text-white">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyClick(prog.title)}
                  className="relative z-10 mt-7 sm:mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-500 ease-out group-hover:bg-white group-hover:text-[#1D4ED8] group-hover:shadow-lg cursor-pointer active:scale-[0.98]"
                >
                  Apply / Enquire for {prog.code}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          *Subject to applicable university eligibility criteria and selection procedure.
        </p>
      </div>
    </section>
  );
}

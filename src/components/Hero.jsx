import React, { useState, useEffect } from 'react';
import { GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO_CONTENT, PROGRAMMES } from '../data/hmctData';

const STATS_BAR = [
  { value: 'AICTE', label: 'APPROVED', sub: 'BHMCT PROGRAMME' },
  { value: 'NAAC A+', label: 'ACCREDITED', sub: 'UNIVERSITY' },
  { value: '3–4 Years', label: 'UNDERGRADUATE', sub: '& 2 YEARS* PG' },
  { value: '₹1,20,000', label: 'PER YEAR', sub: 'ANNUAL TUITION FEE' },
];

const STATES = [
  'Rajasthan',
  'Delhi NCR',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Haryana',
  'Gujarat',
  'Maharashtra',
  'Other State',
];

export default function Hero({ preselectedProgramme, onApplyClick }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    city: '',
    programme: preselectedProgramme || '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProgramme) {
      setSubmitted(false);
      setFormData((prev) => ({ ...prev, programme: preselectedProgramme }));
    }
  }, [preselectedProgramme]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#0F172A] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 lg:rounded-b-[40px]"
    >
      {/* Background Photo with Soft Directional Scrim */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/Front%20office%20lab.jpeg"
          alt="School of Hotel Management and Catering Technology Front Office Lab at Suresh Gyan Vihar University, Jaipur"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/65 to-[#0F172A]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/55 via-transparent to-[#0F172A]/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            {/* Top Glass Pill Badge */}
            <div
              className="animate-hero-up mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/20 bg-[#1E293B]/85 px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white/95 shadow-sm"
              style={{ animationDelay: '0ms' }}
            >
              <GraduationCap className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{HERO_CONTENT.badges[0]} • {HERO_CONTENT.badges[1]}</span>
            </div>

            {/* Bold White + Italic Royal Blue Headline */}
            <h1
              className="animate-hero-up text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm"
              style={{ animationDelay: '90ms' }}
            >
              School of{' '}
              <span className="text-[#60A5FA] italic">
                Hotel Management &amp; Catering Technology
              </span>
            </h1>

            <p
              className="animate-hero-up mt-4 text-base sm:text-lg font-semibold text-[#BFDBFE] drop-shadow-sm"
              style={{ animationDelay: '160ms' }}
            >
              {HERO_CONTENT.tagline}
            </p>

            <div
              className="animate-hero-up mt-4 space-y-2.5 text-sm sm:text-base leading-relaxed text-white/95 max-w-2xl drop-shadow-sm"
              style={{ animationDelay: '230ms' }}
            >
              <p>{HERO_CONTENT.introPrimary}</p>
              <p className="text-white/85">{HERO_CONTENT.introSecondary}</p>
            </div>

            {/* Dual Action Pills */}
            <div
              className="animate-hero-up mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5"
              style={{ animationDelay: '300ms' }}
            >
              <button
                type="button"
                onClick={onApplyClick}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                Apply Now
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <a
                href="#programmes"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-[#1E293B]/80 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Explore Programmes
              </a>
            </div>

            {/* Bottom 4 Soft Stat Pills (GPU-Friendly, No Heavy Blur) */}
            <div
              className="animate-hero-up mt-9 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
              style={{ animationDelay: '380ms' }}
            >
              {STATS_BAR.map((item) => (
                <div
                  key={item.value}
                  className="rounded-3xl border border-white/15 bg-[#0F172A]/85 px-4 py-3.5 sm:py-4 transition-transform duration-200 hover:-translate-y-1 hover:border-[#60A5FA]/50"
                >
                  <div className="text-base sm:text-lg lg:text-xl font-extrabold text-white leading-tight">
                    {item.value}
                  </div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-blue-200">
                    {item.label}
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-300">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Soft-Rounded White Apply Now Card */}
          <div id="hero-apply-form" className="lg:col-span-5 scroll-mt-24 animate-hero-card">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-md rounded-[28px] bg-white p-5 sm:p-7 shadow-2xl shadow-slate-950/35 ring-1 ring-white/40">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                    Application Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you, <span className="font-semibold text-[#0F172A]">{formData.name}</span>. Our SGVU HMCT admission counsellors will reach out to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        state: '',
                        city: '',
                        programme: '',
                      });
                    }}
                    className="mt-6 rounded-full bg-[#2563EB] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer transition-all hover:bg-[#1D4ED8]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                      Admissions Open
                    </span>
                    <h2 className="mt-2.5 text-2xl font-extrabold text-[#0F172A]">
                      Apply Now
                    </h2>
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {HERO_CONTENT.schoolName}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="hero-apply-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter Name *"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter Email Address *"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex rounded-xl border border-slate-200 bg-slate-50/40 overflow-hidden transition-all focus-within:border-[#2563EB] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                      <span className="inline-flex items-center bg-slate-100/80 px-3.5 text-xs font-semibold text-slate-600 border-r border-slate-200">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter Mobile Number *"
                        className="w-full bg-transparent px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Select State *</option>
                        {STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Enter City *"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Applying For <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.programme}
                      onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select Applying For *</option>
                      {PROGRAMMES.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title} ({p.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition-all duration-200 hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  >
                    Submit Application Enquiry
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

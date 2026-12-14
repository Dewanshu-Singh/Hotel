import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, MapPin, ArrowRight, HelpCircle, Globe, MessageCircleQuestion } from 'lucide-react';
import { FAQS, CONTACT_CONTENT } from '../data/hmctData';

export default function FaqAndContactSection({ onApplyClick }) {
  const [openIndex, setOpenIndex] = useState(0);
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
    <>
      {/* FAQ Section */}
      <section
        id="faqs"
        ref={sectionRef}
        className="relative overflow-hidden bg-white py-20 sm:py-24 border-t border-slate-200/70"
      >
        {/* Clear Live Culinary Workshop Background Photo */}
        <div className="absolute inset-0">
          <img
            src="/images/WhatsApp%20Image%202026-05-15%20at%2010.02.00%20AM.jpeg"
            alt="SGVU HMCT Live Culinary Workshop"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-slate-950/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Sticky Intro & Support Card */}
            <div
              className={`lg:col-span-4 lg:sticky lg:top-28 space-y-5 transition-all duration-500 ease-out ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="rounded-[26px] border border-slate-200/90 bg-white/95 p-6 shadow-md">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] border border-blue-100">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Frequently Asked Questions
                </div>

                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight text-[#0F172A]">
                  Everything You Need to Know
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Clear answers about SGVU HMCT programmes, eligibility, practical training, and global hospitality careers.
                </p>
              </div>

              {/* Interactive Help Card */}
              <div className="rounded-[26px] border border-blue-100 bg-white/95 p-6 shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm shadow-blue-600/20">
                  <MessageCircleQuestion className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">
                  Still have questions?
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Connect directly with our Jaipur campus admission counsellors for personalised programme guidance.
                </p>
                <button
                  type="button"
                  onClick={onApplyClick}
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:-translate-y-0.5 cursor-pointer"
                >
                  Enquire / Apply Now
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Smooth Animated Accordion List */}
            <div className="lg:col-span-8 space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    style={{ transitionDelay: inView ? `${idx * 55}ms` : '0ms' }}
                    className={`group overflow-hidden rounded-[24px] border transition-all duration-300 ease-out ${
                      isOpen
                        ? 'border-blue-300 bg-[#F8FAFC] shadow-md shadow-blue-900/5'
                        : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'
                    } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4.5 sm:py-5 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3.5 text-base sm:text-lg font-bold text-[#0F172A]">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors duration-300 ${
                            isOpen
                              ? 'bg-[#2563EB] text-white shadow-xs'
                              : 'bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="leading-snug">{faq.q}</span>
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'border-blue-200 bg-[#2563EB] text-white rotate-180'
                            : 'border-slate-200 bg-slate-50 text-[#2563EB] group-hover:border-blue-200 group-hover:bg-blue-50'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Smooth Grid-Row Accordion Animation */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-200/70 px-5 sm:px-6 py-4 sm:pl-[74px] text-sm sm:text-base leading-relaxed text-slate-600">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Final CTA Strip (Redirects straight to Hero Apply Now Form) */}
      <section id="contact" className="bg-[#F8FAFC] py-14 sm:py-16 border-t border-slate-200/70">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] p-6 sm:p-12 shadow-xl shadow-blue-900/15">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-white">
                  {CONTACT_CONTENT.heading}
                </h2>
                <p className="mt-3 text-base text-blue-100 max-w-2xl">
                  {CONTACT_CONTENT.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-blue-100">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-200 shrink-0" />
                    {CONTACT_CONTENT.campus}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-200 shrink-0" />
                    gyanvihar.org
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={onApplyClick}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-extrabold text-[#1D4ED8] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 cursor-pointer"
                >
                  Apply Now
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

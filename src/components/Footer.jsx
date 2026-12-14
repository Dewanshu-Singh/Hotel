import React from 'react';
import { Award, ShieldCheck, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0B1120] text-slate-400">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Left Brand Block with Original SGVU Logo */}
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex h-13 w-[140px] items-center justify-center overflow-hidden rounded-2xl bg-white px-2.5 shadow-sm">
                <img
                  src="/images/logo2.png"
                  alt="Suresh Gyan Vihar University"
                  loading="lazy"
                  decoding="async"
                  className="h-[126px] w-[126px] max-w-none object-contain"
                />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
                  Suresh Gyan Vihar University, Jaipur
                </div>
                <div className="text-base sm:text-lg font-bold text-white">
                  School of Hotel Management &amp; Catering Technology
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-lg">
              Building Hospitality Professionals. Creating Future Leaders. Industry-oriented education, experiential learning and professional training in Jaipur.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#60A5FA]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5" /> AICTE Approved
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <Award className="h-3.5 w-3.5" /> NAAC A+ Accredited University
              </span>
            </div>
          </div>

          {/* Right Programmes Block */}
          <div className="md:col-span-5 md:justify-self-end">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Programmes at HMCT
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>B.Sc. Hospitality &amp; Hotel Administration (3 Years)</li>
              <li>Bachelor of Hotel Management &amp; Catering Technology — BHMCT (4 Years)</li>
              <li>M.Sc. Hospitality &amp; Hotel Administration (2 Years*)</li>
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-800/80">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Admissions Email
              </div>
              <a
                href="mailto:admissions@mygyanvihar.com"
                className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[#60A5FA] transition-colors hover:border-[#60A5FA]/50 hover:bg-white/[0.08] hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                admissions@mygyanvihar.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

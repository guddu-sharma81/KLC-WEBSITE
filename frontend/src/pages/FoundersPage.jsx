import React, { useEffect } from 'react';
import {
  Award, Building2, CheckCircle2, ChevronRight, Calendar,
  PhoneCall, ShieldCheck, Quote, Users, Sparkles, ArrowLeft
} from 'lucide-react';
import { HOSPITAL_INFO, FOUNDERS_DIRECTORS } from '../data/hospitalData';
import { setJsonLd } from '../utils/seo';

export default function FoundersPage({ onOpenBooking, onNavigate }) {
  useEffect(() => {
    setJsonLd('founders-jsonld', {
      '@context': 'https://schema.org',
      '@graph': [
        ...FOUNDERS_DIRECTORS.map((d) => ({
          '@type': 'Person',
          name: d.name,
          jobTitle: d.role,
          description: d.bio,
          worksFor: {
            '@type': 'Hospital',
            name: 'KLC Hospitals',
            url: window.location.origin
          }
        })),
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${window.location.origin}/about` },
            { '@type': 'ListItem', position: 3, name: 'Founders & Directors', item: `${window.location.origin}/about/founders` }
          ]
        }
      ]
    });
    return () => {
      const el = document.getElementById('founders-jsonld');
      if (el) el.remove();
    };
  }, []);
  return (
    <div className="bg-slate-50 min-h-screen text-[#002e29]">
      {/* 1. HERO HEADER */}
      <div className="relative bg-gradient-to-r from-[#002420] via-[#003d37] to-[#001714] text-white py-12 sm:py-16 px-4 sm:px-6 overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#008277]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4af37]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 w-full">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold text-teal-300 mb-3 uppercase tracking-wider flex-wrap">
            <button onClick={() => onNavigate('home')} className="hover:underline hover:text-white cursor-pointer">
              Home
            </button>
            <ChevronRight size={12} className="text-teal-400" />
            <button onClick={() => onNavigate('about')} className="hover:underline hover:text-white cursor-pointer">
              About Us
            </button>
            <ChevronRight size={12} className="text-teal-400" />
            <span className="text-white font-bold">Founders & Directors</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#d4af37]/40 text-[#f8df8c] text-[11px] font-bold backdrop-blur-md">
                <Award size={13} className="text-[#d4af37]" />
                <span>Board of Directors & Governance</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Founders & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f8df8c] via-teal-200 to-emerald-300">Leadership Team</span>
            </h1>

            <p className="text-teal-100/90 text-xs sm:text-base max-w-2xl mx-auto font-medium leading-relaxed">
              Meet the visionary founders and Board of Directors guiding {HOSPITAL_INFO.name} ({HOSPITAL_INFO.parentUnit}) toward clinical excellence, ethical care, and accessible super-speciality healthcare.
            </p>
          </div>
        </div>
      </div>

      {/* 2. BOARD OF DIRECTORS OVERVIEW STRIP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-20 mb-10 sm:mb-14">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-[#008277] shrink-0 hidden sm:flex">
              <Users size={22} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#002e29]">
                Board of Directors & Governance
              </h2>
              <p className="text-xs text-slate-600">
                Committed to NABH-grade patient safety, transparent pricing, and 24x7 medical readiness across Patna & Chhapra.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#008277] text-xs font-bold border border-teal-200 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={14} />
            <span>Back to About Us</span>
          </button>
        </div>
      </div>

      {/* 3. FOUNDERS & DIRECTORS DETAILED PROFILES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {FOUNDERS_DIRECTORS.map((director) => (
            <article
              key={director.id}
              className={`bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col border ${
                director.isLead ? 'border-[#d4af37]/70 ring-1 ring-[#d4af37]/30' : 'border-slate-200/90'
              }`}
            >
              {/* Director Portrait */}
              <div className="relative bg-gradient-to-b from-slate-100 to-white p-5 pb-0 flex flex-col items-center">
                <div
                  className={`w-full max-w-[280px] aspect-[264/246] rounded-2xl overflow-hidden shadow-md border-2 ${
                    director.isLead ? 'border-[#d4af37]' : 'border-slate-200'
                  }`}
                >
                  <img
                    src={director.image}
                    alt={director.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Role Pill */}
                <span
                  className={`-mt-3.5 relative z-10 px-4 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm border ${
                    director.isLead
                      ? 'bg-[#002420] text-[#f8df8c] border-[#d4af37]/60'
                      : 'bg-teal-50 text-[#008277] border-teal-200'
                  }`}
                >
                  {director.badge}
                </span>
              </div>

              {/* Details Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-black text-[#002e29]">
                    {director.name}
                  </h3>
                  <p className="text-xs font-bold text-[#008277] mt-0.5 uppercase tracking-wide">
                    {director.role}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center justify-center gap-1">
                    <Building2 size={12} className="text-slate-400 shrink-0" />
                    <span>{director.unit}</span>
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {director.bio}
                </p>

                {/* Key Responsibilities */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-5">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#008277]" />
                    <span>Key Leadership Areas</span>
                  </h4>
                  <ul className="space-y-2">
                    {director.focusAreas.map((area, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 size={13} className="text-[#008277] shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Leadership Quote */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs italic text-slate-600">
                  <Quote size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">"{director.quote}"</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 4. GOVERNANCE & ETHICS HIGHLIGHT */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#008277] mb-1.5">
              <Sparkles size={14} />
              <span>Our Leadership Commitment</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002e29]">
              Governance Built on Trust & Patient Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#f6faf9] border border-teal-100">
              <h3 className="text-sm font-black text-[#002e29] mb-1.5">Ethical Clinical Practice</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every treatment plan and surgical recommendation is guided by evidence-based medical protocols with zero unnecessary procedures.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#f6faf9] border border-teal-100">
              <h3 className="text-sm font-black text-[#002e29] mb-1.5">24x7 Leadership Oversight</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Direct executive involvement in ICU readiness, emergency trauma response, and continuous patient feedback resolution.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#f6faf9] border border-teal-100">
              <h3 className="text-sm font-black text-[#002e29] mb-1.5">Accessible Multispeciality Care</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Expanding modern robotic, laparoscopic, and critical care facilities across Patna and Chhapra with 45+ cashless TPA tie-ups.
              </p>
            </div>
          </div>
        </div>

        {/* 5. BOTTOM CTA BANNER */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#002420] via-[#003831] to-[#001714] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black mb-2 text-white">
              Need Assistance or Specialist Consultation?
            </h3>
            <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed">
              Connect with our senior medical team or call our 24x7 helpline at {HOSPITAL_INFO.emergencyNumber} for immediate support.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 rounded-xl bg-[#008277] hover:bg-[#009b8e] text-white font-black text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-2"
            >
              <Calendar size={15} />
              <span>Book Appointment</span>
            </button>
            <a
              href={`tel:${HOSPITAL_INFO.emergencyNumber.replace(/-/g, '')}`}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all flex items-center gap-2"
            >
              <PhoneCall size={15} className="text-[#d4af37]" />
              <span>{HOSPITAL_INFO.emergencyNumber}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

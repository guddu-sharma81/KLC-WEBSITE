import React, { useEffect } from 'react';
import {
  ArrowLeft, Calendar, Award, ShieldCheck,
  CheckCircle2, PhoneCall, MapPin, Star, Stethoscope,
  GraduationCap, ChevronRight, Languages, Sparkles
} from 'lucide-react';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { applyPageSEO, setJsonLd } from '../utils/seo';

export default function DoctorDetailPage({ doctorSlug, onOpenBooking, onBookDoctor, onNavigate }) {
  const doctor = DOCTORS.find((d) => d.slug === doctorSlug || d.id === doctorSlug) || DOCTORS[0];
  const otherDoctors = DOCTORS.filter((d) => d.id !== doctor.id).slice(0, 3);

  // Dynamic SEO Meta Tags & Schema.org Physician JSON-LD for Google Search indexing
  useEffect(() => {
    const pageTitle = `${doctor.name} - ${doctor.designation} in Patna | KLC Hospitals`;
    const pageDesc = `${doctor.name} (${doctor.degrees}) is ${doctor.designation} in ${doctor.departmentName} at KLC Hospitals, Kankarbagh, Patna with ${doctor.experience} experience. Book OPD appointment online or call ${HOSPITAL_INFO.emergencyNumber}.`;
    const pageKeywords = `${doctor.name}, ${doctor.name} Patna, ${doctor.name} KLC Hospitals, ${doctor.designation} Patna, ${doctor.departmentName}, Best ${doctor.designation} in Patna`;
    const cleanPath = `/doctors/${doctor.slug}`;
    const pageUrl = `${window.location.origin}${cleanPath}`;

    applyPageSEO({
      title: pageTitle,
      description: pageDesc,
      keywords: pageKeywords,
      path: cleanPath,
      ogType: 'profile'
    });

    // Schema.org Physician + BreadcrumbList Structured Data
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Physician',
          name: doctor.name,
          description: doctor.bio || pageDesc,
          jobTitle: doctor.designation,
          medicalSpecialty: doctor.departmentName,
          url: pageUrl,
          telephone: `+91-${HOSPITAL_INFO.emergencyNumber}`,
          knowsAbout: doctor.procedures || [doctor.speciality],
          worksFor: {
            '@type': 'Hospital',
            name: 'KLC Hospitals',
            url: window.location.origin,
            telephone: `+91-${HOSPITAL_INFO.emergencyNumber}`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'E-9, RBI Colony, Malahipakari Chowk, Kankarbagh',
              addressLocality: 'Patna',
              addressRegion: 'Bihar',
              postalCode: '800020',
              addressCountry: 'IN'
            }
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(doctor.rating || 4.9),
            reviewCount: String(doctor.reviews || 1200)
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Doctors', item: `${window.location.origin}/doctors` },
            { '@type': 'ListItem', position: 3, name: doctor.name, item: pageUrl }
          ]
        }
      ]
    };

    setJsonLd('doctor-jsonld', jsonLd);

    return () => {
      const existingScript = document.getElementById('doctor-jsonld');
      if (existingScript) existingScript.remove();
    };
  }, [doctor]);

  const handleBookNow = () => {
    if (onBookDoctor) {
      onBookDoctor({
        name: doctor.name,
        department: doctor.departmentName,
        id: doctor.id
      });
    } else if (onOpenBooking) {
      onOpenBooking();
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-[#002e29]">
      {/* 1. SEO BREADCRUMB & HEADER BANNER */}
      <div className="relative bg-gradient-to-r from-[#002420] via-[#003d37] to-[#001714] text-white py-10 sm:py-14 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#008277]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-teal-300 mb-5 uppercase tracking-wider flex-wrap">
            <button onClick={() => onNavigate('home')} className="hover:underline hover:text-white cursor-pointer">
              Home
            </button>
            <ChevronRight size={12} className="text-teal-400" />
            <button onClick={() => onNavigate('doctors')} className="hover:underline hover:text-white cursor-pointer">
              Our Doctors
            </button>
            <ChevronRight size={12} className="text-teal-400" />
            <span className="text-white font-bold">{doctor.name}</span>
          </nav>

          <button
            onClick={() => onNavigate('doctors')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-200 hover:text-white mb-4 cursor-pointer transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Doctors</span>
          </button>

          {/* Main Doctor Profile Card */}
          <div className="bg-white text-[#002e29] rounded-3xl shadow-2xl border border-slate-200/80 p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Portrait Column */}
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[300px] aspect-[4/4.4] rounded-2xl overflow-hidden bg-slate-100 border-2 border-teal-100 shadow-md relative">
                <img
                  src={doctor.image}
                  alt={`${doctor.name} - ${doctor.designation} at KLC Hospitals Patna`}
                  className="w-full h-full object-cover object-top"
                />
                {doctor.availableToday && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#002420] shadow border border-emerald-100">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Available Today</span>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Info Column */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-teal-50 text-[#008277] text-xs font-extrabold uppercase tracking-wider border border-teal-200">
                  {doctor.departmentName}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 inline-flex items-center gap-1">
                  <Star size={12} className="fill-amber-500 text-amber-500" />
                  <span>{doctor.rating} ({doctor.reviews}+ Patient Reviews)</span>
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-black text-[#002420] tracking-tight">
                  {doctor.name}
                </h1>
                <p className="text-base sm:text-lg font-bold text-[#008277] mt-1">
                  {doctor.designation}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <GraduationCap size={18} className="text-[#008277] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Qualifications</span>
                    <span className="font-bold text-[#002e29]">{doctor.degrees}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Award size={18} className="text-[#008277] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Clinical Experience</span>
                    <span className="font-bold text-[#002e29]">{doctor.experience}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <MapPin size={18} className="text-[#008277] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Hospital Location</span>
                    <span className="font-bold text-[#002e29]">{doctor.location || 'KLC Hospitals, Kankarbagh, Patna'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Languages size={18} className="text-[#008277] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Languages Spoken</span>
                    <span className="font-bold text-[#002e29]">English, Hindi</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={handleBookNow}
                  className="px-6 py-3.5 rounded-xl bg-[#008277] hover:bg-[#002420] text-white font-bold text-xs sm:text-sm shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <Calendar size={16} className="text-[#f8df8c]" />
                  <span>Book OPD with {doctor.name}</span>
                </button>
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyNumber.replace(/-/g, '')}`}
                  className="px-5 py-3.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#008277] font-bold text-xs sm:text-sm border border-teal-200 transition-all flex items-center gap-2"
                >
                  <PhoneCall size={15} />
                  <span>OPD Helpline: {HOSPITAL_INFO.emergencyNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ABOUT DOCTOR, SPECIALIZATIONS & OPD SLOTS */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Biography & Expertise */}
          <div className="lg:col-span-2 space-y-6">
            <article className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008277] mb-2">
                <Stethoscope size={15} />
                <span>Doctor Profile & Biography</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#002420] mb-3">
                About {doctor.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {doctor.bio}
              </p>
            </article>

            {doctor.procedures && doctor.procedures.length > 0 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008277] mb-2">
                  <Sparkles size={15} />
                  <span>Clinical Expertise</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#002420] mb-4">
                  Key Procedures & Treatments
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {doctor.procedures.map((proc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#f6faf9] border border-teal-100 text-xs sm:text-sm font-bold text-[#002e29]"
                    >
                      <CheckCircle2 size={16} className="text-[#008277] shrink-0" />
                      <span>{proc}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: NABH Care & Quick Appointment */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="p-5 rounded-2xl bg-[#002420] text-white text-xs space-y-2.5">
                <div className="flex items-center gap-2 font-bold text-[#f8df8c] text-sm">
                  <ShieldCheck size={16} />
                  <span>NABH Accredited Care</span>
                </div>
                <p className="text-teal-100/90 leading-relaxed">
                  Cashless TPA insurance facility available across 45+ major insurers at KLC Hospitals, Patna.
                </p>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full py-3.5 px-4 rounded-xl bg-[#008277] hover:bg-[#002420] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar size={15} className="text-[#f8df8c]" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. OTHER SPECIALISTS AT KLC HOSPITALS */}
        <section className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#008277]">
                KLC Clinical Faculty
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#002420]">
                Other Senior Specialists
              </h2>
            </div>
            <button
              onClick={() => onNavigate('doctors')}
              className="text-xs sm:text-sm font-bold text-[#008277] hover:underline cursor-pointer"
            >
              View All Doctors →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherDoctors.map((rel) => (
              <a
                key={rel.id}
                href={`/doctors/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('doctor-detail', rel.slug);
                }}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-lg hover:border-[#008277]/40 transition-all cursor-pointer flex items-center gap-4"
              >
                <img
                  src={rel.image}
                  alt={rel.name}
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 rounded-xl object-cover object-top shrink-0 border border-slate-100"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-[#002420] truncate">{rel.name}</h3>
                  <p className="text-xs font-bold text-[#008277] truncate">{rel.designation}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">{rel.departmentName}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

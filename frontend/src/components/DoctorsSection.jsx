import React, { useRef, useState, useEffect } from 'react';
import { 
  Calendar, Star, PhoneCall, ArrowRight, ShieldCheck,
  ChevronLeft, ChevronRight
} from 'lucide-react';

import { directorNaveenImg, doctorAmitImg } from '../assets/hospitalAssets';

// Eagerly import all 14 official doctor banner photos from Doctorphotos folder
const doctorImageModules = import.meta.glob('../assets/Doctorphotos/*.jpeg', { eager: true, import: 'default' });

const DOCTORS_LIST = [
  {
    id: 'doc-1',
    name: 'Dr. Naveen Kumar Mishra',
    role: 'Managing Director',
    degrees: 'Hospital Leadership',
    department: 'Hospital Leadership & Director',
    imageKey: '1.46.03 AM (2)',
  },
  {
    id: 'doc-2',
    name: 'Dr. Ashutosh Kumar Sinha',
    role: 'General Physician (Cardiology)',
    degrees: 'Internal Medicine & Cardio',
    department: 'Internal Medicine & Cardiology',
    imageKey: '1.46.13 AM',
  },
  {
    id: 'doc-3',
    name: 'Dr. Neeti Neha',
    role: 'Laser & Laparoscopic Surgeon',
    degrees: 'Minimal Access Surgery',
    department: 'Laser & Laproscopy Surgery',
    imageKey: '1.46.10 AM.',
  },
  {
    id: 'doc-4',
    name: 'Dr. Raj Kishor Roshan',
    role: 'Urologist & General Surgeon',
    degrees: 'Urology & General Surgery',
    department: 'Urology & General Surgery',
    imageKey: '1.46.17 AM.',
  },
  {
    id: 'doc-5',
    name: 'Dr. Rahul Kumar Singh',
    role: 'Orthopedic & Joint Replacement',
    degrees: 'Orthopaedics',
    department: 'Ortho & Joint Replacement',
    imageKey: '1.46.15 AM',
  },
  {
    id: 'doc-6',
    name: 'Dr. Chandan Shekhar',
    role: 'Orthopedics & Joint Replacement',
    degrees: 'Orthopaedics & Trauma',
    department: 'Ortho & Joint Replacement',
    imageKey: '1.46.11 AM',
  },
  {
    id: 'doc-7',
    name: 'Dr. Ajay Kumar',
    role: 'Paediatrician',
    degrees: 'Child Health & NICU',
    department: 'Paediatrics & Child Health (NICU)',
    imageKey: '1.46.10 AM (2)',
  },
  {
    id: 'doc-8',
    name: 'Dr. Kundan Kumar',
    role: 'General Physician',
    degrees: 'General Medicine',
    department: 'General Medicine',
    imageKey: '1.46.14 AM (1)',
  },
  {
    id: 'doc-9',
    name: 'Dr. Vijya',
    role: 'Obs & Gynaecologist',
    degrees: 'Obs & Gynae',
    department: 'Obstetrics & Gynaecology',
    imageKey: '1.46.07 AM (1)',
  },
  {
    id: 'doc-10',
    name: 'Dr. Amit Singh',
    role: 'General Surgeon',
    degrees: 'Surgical Care',
    department: 'General Surgery',
    imageKey: '1.46.18 AM',
  },
];

// Helper to resolve the correct photo for each doctor
const resolveDoctorPhoto = (doc, index) => {
  if (doc.id === 'doc-1') return directorNaveenImg;
  if (doc.id === 'doc-10') return doctorAmitImg;
  const match = Object.entries(doctorImageModules).find(([k]) => k.includes(doc.imageKey));
  if (match) return match[1];
  const allUrls = Object.values(doctorImageModules);
  return allUrls[index % allUrls.length];
};

export default function DoctorsSection({ onBookDoctor }) {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = sliderRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
      return () => {
        el.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, []);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 340;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleBook = (doc) => {
    if (onBookDoctor) {
      onBookDoctor({
        name: doc.name,
        department: doc.department,
        id: doc.id
      });
    }
  };

  return (
    <section id="doctors" className="py-16 sm:py-24 bg-[#f8faf9] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#008277]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between max-w-3xl lg:max-w-none mx-auto mb-10 sm:mb-12">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#008277] uppercase mb-3">
              <span className="w-6 h-px bg-[#008277]" />
              Our Medical Faculty • 10+ Senior Specialists
              <span className="w-6 h-px bg-[#008277]" />
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002420] mb-3 tracking-tight">
              Our Leading <span className="text-[#008277]">Doctors & Specialists</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              Consult with Bihar's trusted team of super-specialists across surgery, medicine, orthopaedics, and critical care at KLC Hospitals.
            </p>
          </div>

          {/* Header Arrow Controls */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 mt-4 sm:mt-0">
            <button
              onClick={() => handleScroll('left')}
              disabled={!canScrollLeft}
              aria-label="Slide Left"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                canScrollLeft
                  ? 'border-teal-200 bg-white text-[#002420] hover:bg-[#008277] hover:text-white hover:border-[#008277] shadow-sm cursor-pointer'
                  : 'border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed opacity-50'
              }`}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => handleScroll('right')}
              disabled={!canScrollRight}
              aria-label="Slide Right"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                canScrollRight
                  ? 'border-teal-200 bg-white text-[#002420] hover:bg-[#008277] hover:text-white hover:border-[#008277] shadow-sm cursor-pointer'
                  : 'border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed opacity-50'
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>

      {/* Manual Slider Container with Left & Right Floating Arrows */}
      <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-3">
        {/* Floating Left Arrow Button */}
        <button
          onClick={() => handleScroll('left')}
          disabled={!canScrollLeft}
          aria-label="Previous Doctors"
          className={`absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-teal-100 flex items-center justify-center transition-all duration-200 active:scale-95 ${
            canScrollLeft
              ? 'text-[#002420] hover:bg-[#008277] hover:text-white hover:border-[#008277] cursor-pointer opacity-100'
              : 'text-slate-300 border-slate-100 cursor-not-allowed opacity-30'
          }`}
        >
          <ChevronLeft size={24} className="stroke-[2.5]" />
        </button>

        {/* Floating Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          disabled={!canScrollRight}
          aria-label="Next Doctors"
          className={`absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-teal-100 flex items-center justify-center transition-all duration-200 active:scale-95 ${
            canScrollRight
              ? 'text-[#002420] hover:bg-[#008277] hover:text-white hover:border-[#008277] cursor-pointer opacity-100'
              : 'text-slate-300 border-slate-100 cursor-not-allowed opacity-30'
          }`}
        >
          <ChevronRight size={24} className="stroke-[2.5]" />
        </button>

        {/* Scrollable Track */}
        <div
          ref={sliderRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth py-3 px-2 sm:px-6 snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {DOCTORS_LIST.map((doc, index) => {
            const photoUrl = resolveDoctorPhoto(doc, index);

            return (
              <div
                key={doc.id}
                className="w-[270px] sm:w-[310px] shrink-0 snap-start flex flex-col"
              >
                <div 
                  className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer h-full"
                  onClick={() => handleBook(doc)}
                >
                  {/* Doctor Full Poster Image */}
                  <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
                    <img
                      src={photoUrl}
                      alt={doc.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />

                    {/* Availability Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#002420] shadow-md border border-white/60">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Available</span>
                    </div>
                  </div>

                  {/* Card Bottom: Quick Consultation Button */}
                  <div className="p-3.5 sm:p-4 bg-white border-t border-slate-100 mt-auto flex flex-col gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBook(doc);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#008277] hover:bg-[#002420] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-98 cursor-pointer group/btn"
                    >
                      <Calendar size={14} className="text-[#f8df8c]" />
                      <span>Book Consultation</span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer text */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 pt-4">
        <div className="text-center">
          <a
            href="tel:7482068777"
            className="inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold text-[#002420] hover:text-[#008277] transition-colors bg-teal-50/80 sm:bg-transparent border border-teal-100 sm:border-0 rounded-2xl px-4 py-2.5 sm:p-0 shadow-sm sm:shadow-none"
          >
            <div className="flex items-center gap-1.5 text-slate-700">
              <PhoneCall size={15} className="text-[#008277] shrink-0" />
              <span>Need Help Finding the Right Doctor?</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-600">Call OPD Helpline:</span>
              <span className="text-[#008277] font-extrabold whitespace-nowrap">74820-68777</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

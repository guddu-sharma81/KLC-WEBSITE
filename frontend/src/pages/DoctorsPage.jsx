import React, { useState, useEffect } from 'react';
import { 
  Search, Star, Calendar, Clock, Award, ShieldCheck, 
  CheckCircle2, ArrowRight, PhoneCall, Sparkles, Filter 
} from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';
import { setJsonLd } from '../utils/seo';

export default function DoctorsPage({ onOpenBooking, onBookDoctor, onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  useEffect(() => {
    setJsonLd('doctors-list-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'KLC Hospitals Doctors & Specialists',
      itemListElement: DOCTORS.map((doc, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Physician',
          name: doc.name,
          jobTitle: doc.designation,
          medicalSpecialty: doc.departmentName,
          url: `${window.location.origin}/doctors/${doc.slug}`
        }
      }))
    });
    return () => {
      const el = document.getElementById('doctors-list-jsonld');
      if (el) el.remove();
    };
  }, []);

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === 'all' || doc.department === selectedDept || (doc.departments && doc.departments.includes(selectedDept));
    const matchesQuery = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.designation && doc.designation.toLowerCase().includes(searchQuery.toLowerCase())) ||
      doc.speciality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.degrees.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesQuery;
  });

  const departments = [
    { id: 'all', label: 'All Specialists' },
    { id: 'gensurgery', label: 'General Surgery' },
    { id: 'orthopaedics', label: 'Orthopaedics' },
    { id: 'laserlap', label: 'Laser & Laparoscopic' },
    { id: 'urology', label: 'Urology' },
    { id: 'cardiology', label: 'Cardiology & Medicine' },
    { id: 'obgyn', label: 'Gynaecology' },
    { id: 'paediatrics', label: 'Paediatrics & NICU' },
    { id: 'genmedicine', label: 'General Medicine' },
    { id: 'leadership', label: 'Leadership' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-[#002e29]">
      {/* Page Hero Header (250px Height, Center Aligned) */}
      <div className="relative bg-gradient-to-r from-[#002420] via-[#003d37] to-[#001714] text-white h-[250px] flex flex-col justify-center px-4 sm:px-6 overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#008277]/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 w-full">
          <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold text-teal-300 mb-2 uppercase tracking-wider">
            <button onClick={() => onNavigate('home')} className="hover:underline hover:text-white cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-white font-bold">Our Doctors</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-teal-400/30 text-teal-200 text-[11px] font-bold backdrop-blur-md">
                <Award size={13} className="text-[#f8df8c]" />
                <span>160+ Super Specialists Across 30+ Disciplines</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Meet Our Eminent <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-200 to-emerald-300">Medical Faculty</span>
            </h1>

            <p className="text-teal-100/90 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Distinguished Specialists Trained at AIIMS, PGIMER & Leading Global Centers.
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-20 space-y-3">
        <div className="p-4 bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Department Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedDept === dept.id
                    ? 'bg-[#008277] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {dept.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctor by name, specialty..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-[#008277]"
            />
          </div>

        </div>
      </div>

      {/* Doctors Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8">
            <p className="text-slate-500 text-base font-semibold mb-3">No specialists match your search criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedDept('all'); }}
              className="px-4 py-2 rounded-xl bg-[#008277] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                onClick={() => onNavigate('doctor-detail', doc.slug)}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl hover:-translate-y-1 hover:border-[#008277]/50 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* Doctor Portrait */}
                  <div className="relative bg-gradient-to-b from-slate-50 to-white p-5 pb-3 border-b border-slate-100">
                    <div className="relative aspect-[4/4.2] w-full max-w-[260px] mx-auto rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-xs">
                      <img 
                        src={doc.image} 
                        alt={`${doc.name} - ${doc.designation}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Availability & Experience Badges */}
                    <div className="flex items-center justify-between gap-2 mt-3 px-1">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Available</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-50 text-[#008277] text-[11px] font-bold border border-teal-100">
                        <Award size={12} />
                        <span>{doc.experience}</span>
                      </span>
                    </div>
                  </div>

                  {/* Doctor Name, Designation & Department */}
                  <div className="p-5 text-center space-y-2">
                    <h2 className="text-lg sm:text-xl font-black text-[#002420] group-hover:text-[#008277] transition-colors leading-snug">
                      {doc.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-[#008277]">
                      {doc.designation}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                      {doc.degrees}
                    </p>

                    <div className="pt-1 flex justify-center">
                      <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-[11px] font-extrabold uppercase tracking-wider border border-sky-200">
                        {doc.departmentName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions: View SEO Profile & Book OPD */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
                  <a
                    href={`/doctors/${doc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onNavigate('doctor-detail', doc.slug);
                    }}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-teal-50 text-[#002e29] hover:text-[#008277] font-bold text-xs border border-slate-200 hover:border-teal-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Profile</span>
                    <ArrowRight size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onBookDoctor) {
                        onBookDoctor({
                          name: doc.name,
                          department: doc.departmentName,
                          id: doc.id
                        });
                      } else {
                        onOpenBooking();
                      }
                    }}
                    className="py-2.5 px-3 rounded-xl bg-[#008277] hover:bg-[#002420] text-white font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar size={13} className="text-[#f8df8c]" />
                    <span>Book OPD</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

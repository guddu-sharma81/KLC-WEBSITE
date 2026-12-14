import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import TopEmergencyBar from './components/TopEmergencyBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import QuickBookingWidget from './components/QuickBookingWidget';
import StatsCounter from './components/StatsCounter';
import AboutSection from './components/AboutSection';
import SpecialitiesSection from './components/SpecialitiesSection';
import FloatingSocialBar from './components/FloatingSocialBar';
import { SPECIALITIES_DETAIL } from './data/specialitiesDetailData';
import { applyPageSEO, PAGE_SEO_CONFIG } from './utils/seo';

// Lazy-loaded below-the-fold sections & modals
const PhysiotherapySection = lazy(() => import('./components/PhysiotherapySection'));
const DoctorsSection = lazy(() => import('./components/DoctorsSection'));
const GallerySection = lazy(() => import('./components/GallerySection'));
const FacilitiesSection = lazy(() => import('./components/FacilitiesSection'));
const RoomCategorySection = lazy(() => import('./components/RoomCategorySection'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const HospitalTourSection = lazy(() => import('./components/HospitalTourSection'));
const AppointmentModal = lazy(() => import('./components/AppointmentModal'));
const VirtualAssistant = lazy(() => import('./components/VirtualAssistant'));
const Footer = lazy(() => import('./components/Footer'));

// Lazy-loaded Dedicated Detail Pages
const AboutPage = lazy(() => import('./pages/AboutPage'));
const FoundersPage = lazy(() => import('./pages/FoundersPage'));
const SpecialitiesPage = lazy(() => import('./pages/SpecialitiesPage'));
const SpecialityDetailPage = lazy(() => import('./pages/SpecialityDetailPage'));
const PhysiotherapyPage = lazy(() => import('./pages/PhysiotherapyPage'));
const DoctorsPage = lazy(() => import('./pages/DoctorsPage'));
const DoctorDetailPage = lazy(() => import('./pages/DoctorDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const PageLoader = () => (
  <div className="min-h-[40vh] flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-[#008277]/20 border-t-[#008277] rounded-full animate-spin" />
  </div>
);

export default function App() {
  const parseRoute = () => {
    // Support clean pathname URLs (SEO-friendly) and gracefully migrate any legacy #hash URLs
    const hashRaw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const pathRaw = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const raw = pathRaw || hashRaw;

    if (!raw || raw === 'home') return { page: 'home', slug: '', cleanPath: '/' };

    if (raw.startsWith('specialities/') || raw.startsWith('speciality/')) {
      const parts = raw.split('/');
      const slug = parts[1] || 'knee-replacement';
      return { page: 'speciality-detail', slug, cleanPath: `/specialities/${slug}` };
    }

    if (raw.startsWith('doctors/') || raw.startsWith('doctor/')) {
      const parts = raw.split('/');
      const slug = parts[1] || 'dr-naveen-kumar-mishra';
      return { page: 'doctor-detail', slug, cleanPath: `/doctors/${slug}` };
    }

    if (raw === 'about/founders' || raw === 'founders') {
      return { page: 'founders', slug: '', cleanPath: '/about/founders' };
    }

    if (['about', 'specialities', 'specialties', 'physiotherapy', 'doctors', 'gallery', 'contact'].includes(raw)) {
      const page = raw === 'specialties' ? 'specialities' : raw;
      return { page, slug: '', cleanPath: `/${page}` };
    }

    if (SPECIALITIES_DETAIL[raw]) {
      return { page: 'speciality-detail', slug: raw, cleanPath: `/specialities/${raw}` };
    }

    return { page: 'home', slug: '', cleanPath: '/' };
  };

  const initialRoute = parseRoute();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [currentSpecialitySlug, setCurrentSpecialitySlug] = useState(
    initialRoute.page === 'speciality-detail' ? initialRoute.slug : 'knee-replacement'
  );
  const [currentDoctorSlug, setCurrentDoctorSlug] = useState(
    initialRoute.page === 'doctor-detail' ? initialRoute.slug : 'dr-naveen-kumar-mishra'
  );

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState(null);

  // Convert legacy #hash URL on initial load to clean SEO URL without reload
  useEffect(() => {
    if (window.location.hash && initialRoute.cleanPath !== window.location.pathname) {
      window.history.replaceState({}, '', initialRoute.cleanPath);
    }
  }, []);

  // Apply page-level SEO metadata whenever currentPage changes
  useEffect(() => {
    if (currentPage !== 'doctor-detail' && currentPage !== 'speciality-detail') {
      const seo = PAGE_SEO_CONFIG[currentPage] || PAGE_SEO_CONFIG.home;
      applyPageSEO(seo);
    }
  }, [currentPage]);

  // Sync state with browser Back/Forward buttons (popstate)
  useEffect(() => {
    const handleRouteChange = () => {
      const route = parseRoute();
      setCurrentPage(route.page);
      if (route.page === 'speciality-detail' && route.slug) {
        setCurrentSpecialitySlug(route.slug);
      }
      if (route.page === 'doctor-detail' && route.slug) {
        setCurrentDoctorSlug(route.slug);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  const handleNavigate = (page, subSlug = '') => {
    let targetPath = '/';
    if (page === 'speciality-detail' || (page === 'specialities' && subSlug)) {
      const slug = subSlug || 'knee-replacement';
      setCurrentPage('speciality-detail');
      setCurrentSpecialitySlug(slug);
      targetPath = `/specialities/${slug}`;
    } else if (page === 'doctor-detail' || (page === 'doctors' && subSlug)) {
      const slug = subSlug || 'dr-naveen-kumar-mishra';
      setCurrentPage('doctor-detail');
      setCurrentDoctorSlug(slug);
      targetPath = `/doctors/${slug}`;
    } else if (page === 'founders') {
      setCurrentPage('founders');
      setCurrentSpecialitySlug('');
      targetPath = '/about/founders';
    } else {
      const target = page === 'specialties' ? 'specialities' : page;
      setCurrentPage(target);
      setCurrentSpecialitySlug('');
      targetPath = target === 'home' ? '/' : `/${target}`;
    }

    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = () => {
    setBookingPrefill(null);
    setIsBookingModalOpen(true);
  };

  const handleBookWithData = (data) => {
    setBookingPrefill(data);
    setIsBookingModalOpen(true);
  };

  const handleOpenEmergency = () => {
    handleNavigate('contact');
  };

  const handleSelectSpecialty = (specialty) => {
    setBookingPrefill({
      department: specialty.title
    });
    setIsBookingModalOpen(true);
  };

  const handleBookDoctor = (doctor) => {
    setBookingPrefill({
      doctor: doctor.name,
      doctorId: doctor.id,
      department: doctor.department
    });
    setIsBookingModalOpen(true);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#f6faf9] text-[#0c1e1c] selection:bg-[#008277] selection:text-white">
        {/* 24/7 Top Emergency Bar */}
        <TopEmergencyBar onOpenEmergency={handleOpenEmergency} />

        {/* Main Sticky Navbar with Full Multi-Page Navigation */}
        <Navbar 
          onOpenBooking={handleOpenBooking} 
          onOpenEmergency={handleOpenEmergency} 
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            {/* Dedicated Page Routing */}
            {currentPage === 'about' && (
              <AboutPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'founders' && (
              <FoundersPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'specialities' && (
              <SpecialitiesPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'speciality-detail' && (
              <SpecialityDetailPage 
                specialitySlug={currentSpecialitySlug}
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'physiotherapy' && (
              <PhysiotherapyPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'doctors' && (
              <DoctorsPage 
                onOpenBooking={handleOpenBooking} 
                onBookDoctor={handleBookDoctor}
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'doctor-detail' && (
              <DoctorDetailPage
                doctorSlug={currentDoctorSlug}
                onOpenBooking={handleOpenBooking}
                onBookDoctor={handleBookDoctor}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'gallery' && (
              <GalleryPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'contact' && (
              <ContactPage 
                onOpenBooking={handleOpenBooking} 
                onNavigate={handleNavigate} 
              />
            )}

            {currentPage === 'home' && (
              <>
                {/* Hero Section */}
                <HeroSection 
                  onOpenBooking={handleOpenBooking} 
                  onOpenEmergency={handleOpenEmergency} 
                />

                {/* About KLC Hospitals Section */}
                <AboutSection onOpenBooking={handleOpenBooking} />

                {/* Quick Appointment Finder & Booking Widget */}
                <QuickBookingWidget onBookWithData={handleBookWithData} />

                {/* Live Hospital Metrics / Benchmarks */}
                <StatsCounter />

                {/* Centers of Excellence / Specialties */}
                <SpecialitiesSection 
                  onSelectSpecialty={handleSelectSpecialty} 
                  onOpenBooking={handleOpenBooking}
                />

                {/* Dedicated Physiotherapy & Rehabilitation Section */}
                <PhysiotherapySection onOpenBooking={handleOpenBooking} />

                {/* Distinguished Medical Specialists */}
                <DoctorsSection onBookDoctor={handleBookDoctor} />

                {/* Hospital Infrastructure & Facilities Gallery */}
                <GallerySection />

                {/* Advanced Technology & 24x7 Facilities */}
                <FacilitiesSection 
                  onOpenBooking={handleOpenBooking}
                  onOpenEmergency={handleOpenEmergency}
                />

                {/* Hospital Inpatient Room Categories */}
                <RoomCategorySection onOpenBooking={handleOpenBooking} />

                {/* Verified Patient Stories & Accreditations */}
                <TestimonialsSection />

                {/* Virtual Hospital Tour & Walkthrough */}
                <HospitalTourSection onOpenBooking={handleOpenBooking} />
              </>
            )}
          </Suspense>
        </main>

        {/* Comprehensive Hospital Directory Footer */}
        <Suspense fallback={null}>
          <Footer 
            onOpenBooking={handleOpenBooking} 
            onOpenEmergency={handleOpenEmergency} 
            onNavigate={handleNavigate}
          />
        </Suspense>

        {/* Interactive Appointment Booking Modal */}
        {isBookingModalOpen && (
          <Suspense fallback={null}>
            <AppointmentModal 
              isOpen={isBookingModalOpen}
              onClose={() => setIsBookingModalOpen(false)}
              initialData={bookingPrefill}
            />
          </Suspense>
        )}

        {/* Floating Left-Side Social Media Bar */}
        <FloatingSocialBar />

        {/* Floating KLC Care Bot / Virtual Health Assistant */}
        <Suspense fallback={null}>
          <VirtualAssistant 
            onOpenBooking={handleOpenBooking}
            onOpenEmergency={handleOpenEmergency}
          />
        </Suspense>
      </div>
    </LanguageProvider>
  );
}


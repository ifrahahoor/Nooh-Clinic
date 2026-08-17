import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { getClinicStatus } from '../utils/timeUtils';
import { Calendar, Phone, Navigation, Clock, ShieldCheck, CheckCircle2, HeartPulse, Stethoscope, MapPin } from 'lucide-react';

interface HeroProps {
  onOpenAppointment?: () => void;
  onNavigateToLocation?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAppointment, onNavigateToLocation }) => {
  const { language, t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const status = getClinicStatus(language);

  const handleBookClick = () => {
    if (onOpenAppointment) {
      onOpenAppointment();
    } else {
      navigate('/appointment');
    }
  };

  const handleDirectionsClick = () => {
    if (onNavigateToLocation) {
      onNavigateToLocation();
    } else {
      navigate('/location');
    }
  };

  return (
    <section 
      id="hero" 
      className="relative overflow-hidden bg-[#100e2b] text-white pt-10 pb-16 lg:pt-16 lg:pb-24 min-h-[620px]"
    >
      {/* Exact Uploaded Clinic Facade Photo Background - Rich, crisp and visible */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={IMAGES.clinicExterior}
          alt="DR NOOH CLINIC Building Front Entrance"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_18%] select-none filter contrast-125 brightness-95 saturate-110 scale-100"
        />
        
        {/* Dark elegant tint overlay (rich navy/black gradient) to make the clinic photo deep, clear & high-contrast */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ 
            background: 'linear-gradient(135deg, rgba(14, 18, 48, 0.72) 0%, rgba(7, 35, 75, 0.60) 50%, rgba(10, 15, 38, 0.75) 100%)' 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1230] via-transparent to-[#0e1230]/70 pointer-events-none" />
      </div>

      {/* Decorative Subtle Accent Orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#0B74C9]/20 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-[#159A8A]/20 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Brand Pill & Live Status */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/15 text-teal-300 border border-teal-400/30 shadow-lg backdrop-blur-md">
                <HeartPulse className="w-3.5 h-3.5 text-teal-300" />
                {isRTL ? CLINIC_INFO.nameUrdu : CLINIC_INFO.name}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-lg backdrop-blur-md">
                <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                <span>{status.isOpen ? t.hours.openStatusBadge : t.hours.closedStatusBadge}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight sm:leading-tight drop-shadow-md">
              {t.hero.title}
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-blue-100/95 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal drop-shadow-sm">
              {t.hero.subtitle}
            </p>

            {/* Quick Location & Evening Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-blue-100">
              <div className="flex items-center gap-1.5 bg-[#171541]/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/20 shadow-md">
                <MapPin className="w-4 h-4 text-teal-300 shrink-0" />
                <span className="font-medium text-white">{t.hero.locationLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#171541]/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/20 shadow-md">
                <Clock className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="font-medium text-white">{t.hero.eveningHoursBadge}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                id="hero-book-appointment-btn"
                onClick={handleBookClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#0B74C9] to-[#159A8A] hover:from-[#159A8A] hover:to-[#0B74C9] shadow-xl shadow-blue-900/50 hover:shadow-cyan-900/60 transition-all transform hover:-translate-y-0.5 cursor-pointer text-base"
              >
                <Calendar className="w-5 h-5" />
                <span>{t.hero.bookBtn}</span>
              </button>

              <a
                id="hero-call-btn"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-white bg-white/15 hover:bg-white/25 border border-white/25 shadow-lg backdrop-blur-md transition-all text-base"
              >
                <Phone className="w-5 h-5 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <button
                id="hero-directions-btn"
                onClick={handleDirectionsClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-semibold text-blue-100 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md shadow-md transition-all text-sm cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-teal-300" />
                <span>{t.hero.directionsBtn}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Exact Real Clinic Photograph Display */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-[#171541]/90 backdrop-blur-xl rounded-3xl p-3 sm:p-4 border border-white/20 shadow-2xl overflow-hidden group">
              {/* The Real Photograph Showcase */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black/50 aspect-[4/5] sm:aspect-[3/4]">
                <img
                  src={IMAGES.clinicExterior}
                  alt="DR NOOH CLINIC Storefront and Entrance Facade"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Subtle gradient vignette at bottom of photo for live badges */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171541]/95 via-transparent to-black/20 pointer-events-none" />

                {/* Top Badge on Photo */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#171541]/85 text-teal-300 border border-teal-400/40 backdrop-blur-md shadow-md">
                    <Stethoscope className="w-3.5 h-3.5 text-teal-300" />
                    {isRTL ? CLINIC_INFO.nameUrdu : CLINIC_INFO.name}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/90 text-white shadow-md">
                    ★ 5.0 Rating
                  </span>
                </div>

                {/* Bottom Quick Information Overlay */}
                <div className="absolute bottom-3 left-3 right-3 space-y-2 pointer-events-none">
                  <div className="p-2.5 rounded-xl bg-[#171541]/90 backdrop-blur-md border border-white/15 text-xs text-white">
                    <div className="flex items-center justify-between font-bold text-teal-300 mb-0.5">
                      <span>Dr. Muhammad Nooh</span>
                      <span className="text-[10px] text-blue-200">MBBS (UHS) RPMC</span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      General & Family Physician • Consultation & Diagnostics
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-black/60 backdrop-blur-md text-[11px] text-blue-200 border border-white/10">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-300" />
                      <span>{isRTL ? status.todayHoursText.ur : status.todayHoursText.en}</span>
                    </div>
                    <span className="font-semibold text-emerald-400">{status.isOpen ? '● Open Now' : 'Closed'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';
import { Calendar, Phone, MessageSquare, HeartPulse } from 'lucide-react';

interface CTASectionProps {
  onOpenAppointment?: () => void;
  onOpenWhatsApp?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenAppointment, onOpenWhatsApp }) => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const whatsappUrl = generateWhatsAppBookingUrl();

  const handleBookClick = () => {
    if (onOpenAppointment) {
      onOpenAppointment();
    } else {
      navigate('/appointment');
    }
  };

  const handleWhatsAppClick = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#171541] via-[#073F82] to-[#171541] text-white py-16 sm:py-20">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="cta-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-teal-300 border border-teal-400/30">
          <HeartPulse className="w-3.5 h-3.5" />
          <span>{isRTL ? CLINIC_INFO.nameUrdu : CLINIC_INFO.name}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
          {t.cta.heading}
        </h2>

        <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
          {t.cta.subheading}
        </p>

        {/* 3 Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            id="final-cta-book-btn"
            onClick={handleBookClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#0B74C9] to-[#159A8A] hover:from-[#159A8A] hover:to-[#0B74C9] shadow-xl hover:shadow-cyan-900/50 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>{t.cta.bookBtn}</span>
          </button>

          <a
            id="final-cta-call-btn"
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-base text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
          >
            <Phone className="w-5 h-5 text-teal-300" />
            <span>{CLINIC_INFO.phone}</span>
          </a>

          <a
            id="final-cta-whatsapp-btn"
            href={whatsappUrl}
            onClick={onOpenWhatsApp ? (e) => { e.preventDefault(); handleWhatsAppClick(); } : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-base text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow-lg transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span>{t.cta.whatsappBtn}</span>
          </a>
        </div>

        <div className="pt-2 text-xs text-blue-200/80">
          <span>{isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.full}</span>
        </div>

      </div>
    </section>
  );
};

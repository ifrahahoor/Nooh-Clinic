import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { isRTL } = useLanguage();
  const whatsappUrl = generateWhatsAppBookingUrl();

  return (
    <div
      className={`fixed bottom-20 sm:bottom-6 z-40 ${
        isRTL ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
      }`}
    >
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3 px-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all transform hover:scale-105 group font-bold text-xs sm:text-sm"
        aria-label="Chat on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">
          {isRTL ? 'واٹس ایپ بکنگ' : 'Book via WhatsApp'}
        </span>
      </a>
    </div>
  );
};

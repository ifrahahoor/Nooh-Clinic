import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

export const MobileActionBar: React.FC = () => {
  const { t } = useLanguage();
  const whatsappUrl = generateWhatsAppBookingUrl();

  return (
    <aside aria-label="Mobile quick actions" className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2 px-3 sm:hidden shadow-lg">
      <div className="grid grid-cols-3 gap-2">
        {/* Call button */}
        <a
          id="mobile-action-call"
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-100 text-[#073F82] font-bold text-[11px] hover:bg-slate-200 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#0B74C9] mb-0.5" />
          <span>{t.mobileBar.call}</span>
        </a>

        {/* WhatsApp button */}
        <a
          id="mobile-action-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-50 text-[#1EBE5D] font-bold text-[11px] border border-emerald-200 hover:bg-emerald-100 transition-colors"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>

        {/* Book button */}
        <Link
          id="mobile-action-book"
          to="/appointment"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-[#073F82] to-[#0B74C9] text-white font-bold text-[11px] shadow-sm cursor-pointer"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span>{t.mobileBar.book}</span>
        </Link>
      </div>
    </aside>
  );
};

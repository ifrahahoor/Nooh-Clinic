import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle, PhoneCall } from 'lucide-react';

export const EmergencyDisclaimer: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="bg-amber-500/10 border-y border-amber-500/20 py-3.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-amber-950">
        <div className="flex items-start sm:items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-snug">
            <strong className="font-bold">{t.emergency.title}:</strong> {t.emergency.text}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:1122"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition-colors shadow-xs"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{isRTL ? 'ریسکیو 1122' : 'Rescue 1122'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

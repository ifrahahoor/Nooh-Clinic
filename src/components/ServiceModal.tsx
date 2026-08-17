import React from 'react';
import { ClinicService } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import {
  X,
  Calendar,
  Phone,
  CheckCircle2,
  Stethoscope,
  Users,
  Baby,
  HeartHandshake,
  ShieldPlus,
  Activity,
  Bandage,
  Pill,
  ShieldAlert,
  Info
} from 'lucide-react';

interface ServiceModalProps {
  service: ClinicService | null;
  onClose: () => void;
  onBookService: (serviceSlug: string) => void;
}

const getServiceIcon = (name: string) => {
  switch (name) {
    case 'Stethoscope': return Stethoscope;
    case 'Users': return Users;
    case 'Baby': return Baby;
    case 'HeartHandshake': return HeartHandshake;
    case 'ShieldPlus': return ShieldPlus;
    case 'Activity': return Activity;
    case 'Bandage': return Bandage;
    case 'Pill': return Pill;
    default: return Stethoscope;
  }
};

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onBookService }) => {
  const { language, t, isRTL } = useLanguage();

  if (!service) return null;

  const Icon = getServiceIcon(service.iconName);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#171541] via-[#073F82] to-[#0B74C9] text-white p-6 sm:p-8 relative">
          <button
            id="close-service-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-teal-300 shrink-0">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/30 text-teal-200 border border-teal-400/30 mb-1">
                {service.tag[language]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {service.title[language]}
              </h2>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Detailed Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isRTL ? 'خدمت کی تفصیل' : 'Overview & Clinical Scope'}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {service.fullDescription[language]}
            </p>
          </div>

          {/* Who May Benefit */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isRTL ? 'یہ کس کے لیے مفید ہے؟' : 'Who May Benefit'}
            </h3>
            <div className="space-y-2">
              {service.whoBenefits[language].map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#159A8A] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* What a Consultation Involves */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isRTL ? 'معائنے میں کیا شامل ہے؟' : 'What a Consultation Involves'}
            </h3>
            <div className="space-y-2">
              {service.whatItInvolves[language].map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100">
                  <Info className="w-4 h-4 text-[#0B74C9] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              {isRTL
                ? 'یہ معلومات صرف عام آگاہی کے لیے ہیں۔ کسی مخصوص بیماری کے باقاعدہ علاج کے لیے کلینک میں ڈاکٹر سے معائنہ ضروری ہے۔'
                : 'This service information is for general educational guidance and does not constitute guaranteed clinical outcomes. Consult our doctors for personalized evaluation.'}
            </p>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            id={`modal-service-call-${service.id}`}
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#073F82] bg-white border border-slate-300 hover:bg-slate-100"
          >
            <Phone className="w-4 h-4 text-[#0B74C9]" />
            <span>{CLINIC_INFO.phone}</span>
          </a>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <button
              id={`modal-service-close-btn-${service.id}`}
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              {isRTL ? 'بند کریں' : 'Close'}
            </button>

            <button
              id={`modal-book-service-btn-${service.id}`}
              onClick={() => {
                onClose();
                onBookService(service.slug);
              }}
              className="w-1/2 sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.services.bookService}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

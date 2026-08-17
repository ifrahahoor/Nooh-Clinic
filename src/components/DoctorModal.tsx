import React from 'react';
import { Doctor } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { X, Calendar, Phone, CheckCircle2, Stethoscope, Clock, ShieldCheck, UserCheck } from 'lucide-react';

interface DoctorModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  onBookWithDoctor: (doctorId: string) => void;
}

export const DoctorModal: React.FC<DoctorModalProps> = ({ doctor, onClose, onBookWithDoctor }) => {
  const { language, t, isRTL } = useLanguage();

  if (!doctor) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#171541] via-[#073F82] to-[#0B74C9] text-white p-6 sm:p-8 relative">
          <button
            id="close-doctor-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar / Icon badge */}
            <div className="w-20 h-20 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center text-teal-300 shrink-0">
              <Stethoscope className="w-10 h-10" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-teal-500/30 text-teal-200 border border-teal-400/30 mb-2">
                {doctor.specialty[language]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {doctor.name[language]}
              </h2>
              <p className="text-sm font-semibold text-blue-200 mt-1">
                {doctor.qualifications}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Biography */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isRTL ? 'پیشہ ورانہ تعارف' : 'Professional Profile'}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {doctor.bio[language]}
            </p>
          </div>

          {/* Focus Areas */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isRTL ? 'طبی توجہ کے شعبے' : 'Key Areas of General Healthcare'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {doctor.focusAreas[language].map((area, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#159A8A] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Availability Info */}
          <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#0B74C9] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-[#073F82] block mb-0.5">
                {t.doctors.availableHours}
              </span>
              <p className="text-slate-700 leading-relaxed">
                {doctor.timingNote[language]}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            id={`modal-call-doctor-${doctor.id}`}
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#073F82] bg-white border border-slate-300 hover:bg-slate-100"
          >
            <Phone className="w-4 h-4 text-[#0B74C9]" />
            <span>{CLINIC_INFO.phone}</span>
          </a>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <button
              id={`modal-close-btn-${doctor.id}`}
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              {isRTL ? 'بند کریں' : 'Close'}
            </button>

            <button
              id={`modal-book-doctor-${doctor.id}`}
              onClick={() => {
                onClose();
                onBookWithDoctor(doctor.id);
              }}
              className="w-1/2 sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.doctors.bookWithDoctor}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

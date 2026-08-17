import React from 'react';
import { useNavigate } from 'react-router-dom';
import { OPENING_HOURS, CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { getClinicStatus } from '../utils/timeUtils';
import { Clock, Calendar, Phone, Sparkles, Check, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ClinicHoursProps {
  onOpenAppointment?: () => void;
}

export const ClinicHours: React.FC<ClinicHoursProps> = ({ onOpenAppointment }) => {
  const { language, t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const currentDayIndex = new Date().getDay();
  const status = getClinicStatus(language);

  const handleBook = () => {
    if (onOpenAppointment) {
      onOpenAppointment();
    } else {
      navigate('/appointment');
    }
  };

  return (
    <section id="hours" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#073F82] border border-blue-200">
            <Clock className="w-3.5 h-3.5 text-[#0B74C9]" />
            <span>{t.hours.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.hours.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.hours.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Opening Schedule Table */}
          <div className="lg:col-span-7 bg-[#F5F8FC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800 text-sm sm:text-base">
                    {isRTL ? 'ہفتہ وار شیڈول' : 'Weekly Clinic Timings'}
                  </span>
                  <span className="text-xs text-slate-500">
                    ({isRTL ? 'علامہ اقبال ٹاؤن' : 'Hunza Block'})
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  <span>{status.isOpen ? t.hours.openStatusBadge : t.hours.closedStatusBadge}</span>
                </div>
              </div>

              {/* Hours List */}
              <div className="space-y-2">
                {OPENING_HOURS.map((slot) => {
                  const isToday = slot.dayIndex === currentDayIndex;

                  return (
                    <div
                      key={slot.dayIndex}
                      className={`flex items-center justify-between p-3 sm:p-3.5 rounded-xl transition-all ${
                        isToday
                          ? 'bg-[#073F82] text-white shadow-md font-bold scale-[1.01]'
                          : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/70'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {isToday ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-teal-400 text-slate-900">
                            {isRTL ? 'آج' : 'TODAY'}
                          </span>
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                        )}
                        <span className="text-sm font-semibold">{slot.dayName[language]}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                        <span className={isToday ? 'text-teal-200' : 'text-slate-600'}>
                          {slot.hours[language]}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Special Note */}
              <div className="pt-2 flex items-start gap-2 text-xs text-slate-500">
                <AlertCircle className="w-4 h-4 text-[#0B74C9] shrink-0 mt-0.5" />
                <p>{t.hours.timingNote}</p>
              </div>
            </div>
          </div>

          {/* Right Column: "Need a Doctor Today?" CTA Section */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#171541] via-[#073F82] to-[#171541] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Glow accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#159A8A]/20 rounded-full blur-3xl"></div>

            <div className="relative space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                <span>DR NOOH CLINIC</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                {t.hours.needDoctorToday}
              </h3>

              <p className="text-sm text-blue-100/90 leading-relaxed">
                {t.hours.needDoctorText}
              </p>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 space-y-2 text-xs text-blue-100">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-300" />
                  <span>{isRTL ? 'کوئی لمبا انتظار نہیں' : 'Convenient Evening OPD Hours'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-300" />
                  <span>{isRTL ? 'مستند اور ہمدرد ڈاکٹرز' : 'Qualified MBBS (UHS) RPMC Physicians'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-300" />
                  <span>{isRTL ? 'انڈور میڈیکل اسٹور دستیاب' : 'On-Site Indoor Pharmacy & First Aid'}</span>
                </div>
              </div>
            </div>

            <div className="relative pt-6 border-t border-white/15 space-y-3">
              <button
                id="hours-book-btn"
                onClick={handleBook}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#159A8A] to-[#0B74C9] hover:brightness-110 shadow-lg cursor-pointer transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.hours.bookAppointment}</span>
              </button>

              <a
                id="hours-call-btn"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

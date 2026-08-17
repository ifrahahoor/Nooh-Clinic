import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { OPENING_HOURS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { getClinicStatus } from '../utils/timeUtils';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  Clock,
  Calendar,
  Phone,
  CheckCircle2,
  AlertCircle,
  Sun,
  Moon,
  Sparkles,
  MapPin,
  ShieldCheck
} from 'lucide-react';

export const HoursPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const currentDayIndex = new Date().getDay();
  const status = getClinicStatus(language);

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'اوقاتِ کار' : 'Clinic Hours'}
        title={t.hours.heading}
        subtitle={t.hours.subheading}
        breadcrumbs={[{ label: t.nav.hours }]}
        bgImage={IMAGES.hoursHero}
      />

      {/* Main Schedule Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Opening Schedule Table (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <h2 className="font-extrabold text-[#171541] text-lg sm:text-xl">
                      {isRTL ? 'ہفتہ وار مکمل شیڈول' : 'Complete Weekly Clinic Timetable'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      136-A, Hunza Block, Allama Iqbal Town, Lahore
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    <span>{status.isOpen ? t.hours.openStatusBadge : t.hours.closedStatusBadge}</span>
                  </div>
                </div>

                {/* Hours List */}
                <div className="space-y-2.5">
                  {OPENING_HOURS.map((slot) => {
                    const isToday = slot.dayIndex === currentDayIndex;

                    return (
                      <div
                        key={slot.dayIndex}
                        className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all ${
                          isToday
                            ? 'bg-[#073F82] text-white shadow-md font-bold scale-[1.01]'
                            : 'bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {isToday ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-teal-400 text-slate-900 shadow-sm">
                              {isRTL ? 'آج' : 'TODAY'}
                            </span>
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          )}
                          <span className="text-sm font-semibold">{slot.dayName[language]}</span>
                        </div>

                        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                          {slot.isSunday && (
                            <Sun className={`w-4 h-4 ${isToday ? 'text-amber-300' : 'text-amber-500'}`} />
                          )}
                          <span className={isToday ? 'text-teal-200' : 'text-slate-700 font-semibold'}>
                            {slot.hours[language]}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special Note */}
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-start gap-2.5 text-xs text-[#073F82]">
                <AlertCircle className="w-4 h-4 text-[#0B74C9] shrink-0 mt-0.5" />
                <p>{t.hours.timingNote}</p>
              </div>
            </div>

            {/* Right Column: Key Highlights of Evening Timings (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#171541] via-[#073F82] to-[#171541] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden space-y-6">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-teal-300 text-xs font-bold uppercase tracking-wider border border-white/20">
                  <Moon className="w-3.5 h-3.5" />
                  <span>{isRTL ? 'شام کے اوقات کی سہولت' : 'Convenient Evening Care'}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {t.hours.needDoctorToday}
                </h3>

                <p className="text-sm text-blue-100/90 leading-relaxed">
                  {t.hours.needDoctorText}
                </p>

                {/* Sunday Special Highlight */}
                <div className="p-4 rounded-2xl bg-white/10 border border-white/20 space-y-1.5 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-teal-300 font-bold text-xs sm:text-sm">
                    <Sun className="w-4 h-4 text-amber-300" />
                    <span>{t.hours.sundaySpecial}</span>
                  </div>
                  <p className="text-xs text-blue-200">
                    {isRTL
                      ? 'اتوار کو صبح 10:00 سے رات 11:30 تک کلینک میں معائنے کی سہولت۔'
                      : 'Sunday clinic operates extended morning and evening sessions: 10:00 AM – 11:30 PM.'}
                  </p>
                </div>

                {/* Walk-in note */}
                <div className="space-y-2 text-xs text-blue-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0" />
                    <span>{isRTL ? 'واک ان مریضوں کا خیر مقدم' : 'Walk-in patients warmly welcomed'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0" />
                    <span>{isRTL ? 'پیشگی وقت لینے سے انتظار کا وقت کم ہوتا ہے' : 'Pre-booking minimizes waiting time'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="relative z-10 pt-4 space-y-3">
                <Link
                  to="/appointment"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] text-white font-bold text-sm shadow-md hover:opacity-95 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.hours.bookAppointment}</span>
                </Link>

                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-300" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Emergency notice */}
      <EmergencyDisclaimer />

      {/* CTA section */}
      <CTASection />
    </div>
  );
};

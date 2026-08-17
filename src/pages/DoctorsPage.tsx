import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DOCTORS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  Stethoscope,
  GraduationCap,
  Clock,
  CheckCircle2,
  Calendar,
  Phone,
  MessageSquare,
  ShieldCheck,
  User,
  HeartPulse,
  Sparkles
} from 'lucide-react';
import { generateDoctorWhatsAppBookingUrl } from '../services/appointmentService';

export const DoctorsPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'طبی معالجین' : 'Medical Team'}
        title={t.doctors.heading}
        subtitle={t.doctors.subheading}
        breadcrumbs={[{ label: t.nav.doctors }]}
        bgImage={IMAGES.heroMain}
      />

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Trust Banner */}
          <div className="p-4 sm:p-6 rounded-2xl bg-blue-50/80 border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#073F82]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#0B74C9] shrink-0" />
              <div>
                <span className="font-extrabold block">
                  {isRTL ? 'مستند اور تصدیق شدہ میڈیکل پریکٹیشنرز' : 'Registered & Qualified Medical Practitioners'}
                </span>
                <span className="text-slate-600">
                  {isRTL
                    ? 'ہمارے تمام ڈاکٹرز یونیورسٹی آف ہیلتھ سائنسز (UHS) سے سند یافتہ اور باقاعدہ رجسٹرڈ (RPMC) ہیں۔'
                    : 'All physicians at Dr Nooh Clinic hold verified qualifications from the University of Health Sciences (UHS) and are RPMC registered.'}
                </span>
              </div>
            </div>

            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#073F82] text-white font-bold hover:bg-[#171541] transition-colors"
            >
              <Phone className="w-4 h-4 text-teal-300" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>

          {/* Doctors Full Detailed Cards */}
          <div className="space-y-12">
            {DOCTORS.map((doc, idx) => {
              const whatsappUrl = generateDoctorWhatsAppBookingUrl(doc.name.en);
              return (
                <div
                  key={doc.id}
                  id={doc.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    
                    {/* Left Header / Avatar Column */}
                    <div className="lg:col-span-4 bg-gradient-to-br from-[#171541] via-[#073F82] to-[#0B74C9] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="relative z-10 space-y-6">
                        {/* Emblem Icon */}
                        <div className="w-20 h-20 rounded-3xl bg-white/15 border border-white/20 flex items-center justify-center text-teal-300 shadow-inner">
                          <Stethoscope className="w-10 h-10" />
                        </div>

                        <div>
                          <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-extrabold uppercase tracking-wide mb-2">
                            {doc.gender === 'male'
                              ? (isRTL ? 'مرد معالج' : 'Male Physician')
                              : (isRTL ? 'خاتون معالج' : 'Female Physician')}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                            {doc.name[language]}
                          </h2>
                          <p className="text-teal-200 text-sm font-semibold mt-1">
                            {doc.title[language]}
                          </p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-white/15 text-xs text-blue-100">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-teal-300 shrink-0" />
                            <span className="font-bold">{doc.qualifications}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-cyan-300 shrink-0" />
                            <span>{doc.timingNote[language]}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons inside card */}
                      <div className="relative z-10 pt-8 space-y-2.5">
                        <Link
                          to={`/appointment?doctor=${encodeURIComponent(doc.name.en)}`}
                          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] text-white font-bold text-sm shadow hover:opacity-95 transition-all"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>{isRTL ? 'اس ڈاکٹر سے اپائنٹمنٹ لیں' : 'Book with Doctor'}</span>
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-bold text-xs border border-[#25D366]/30 transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{isRTL ? 'واٹس ایپ پر رابطہ کریں' : 'WhatsApp Consultation'}</span>
                        </a>
                      </div>
                    </div>

                    {/* Right Details Column */}
                    <div className="lg:col-span-8 p-8 sm:p-10 space-y-8">
                      {/* Bio Section */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B74C9] flex items-center gap-1.5">
                          <User className="w-4 h-4" />
                          <span>{isRTL ? 'طبی تعارف اور خاکہ' : 'Professional Profile'}</span>
                        </h3>
                        <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                          {doc.bio[language]}
                        </p>
                      </div>

                      {/* Clinical Roles / Badges */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          {isRTL ? 'طبی شعبہ جات' : 'Practice Areas'}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {doc.roles[language].map((role, rIdx) => (
                            <span
                              key={rIdx}
                              className="px-3 py-1 rounded-xl bg-blue-50 text-[#073F82] border border-blue-100 font-semibold text-xs"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Focus Areas Checklist */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          {isRTL ? 'اہم طبی مہارتیں و مشاورتی خدمات' : 'Key Consultation & Clinical Focus'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {doc.focusAreas[language].map((area, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#159A8A] shrink-0 mt-0.5" />
                              <span>{area}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Doctor Notes */}
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-800">
                            {isRTL ? 'کنسلٹیشن کا شیڈول:' : 'Consultation Timings:'}
                          </span>{' '}
                          <span>{doc.timingNote[language]}</span>
                        </div>
                        <a
                          href={`tel:${CLINIC_INFO.phoneRaw}`}
                          className="font-bold text-[#0B74C9] hover:underline"
                        >
                          {CLINIC_INFO.phone}
                        </a>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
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

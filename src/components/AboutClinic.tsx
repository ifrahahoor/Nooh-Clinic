import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { CheckCircle2, Building2, Clock, ShieldCheck, HeartHandshake, Pill, Stethoscope, ArrowRight, MapPin } from 'lucide-react';

interface AboutClinicProps {
  onOpenAppointment?: () => void;
}

export const AboutClinic: React.FC<AboutClinicProps> = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Clinic Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#073F82] border border-blue-200">
              <Building2 className="w-3.5 h-3.5 text-[#0B74C9]" />
              <span>{t.about.sectionTitle}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight leading-tight">
              {t.about.heading}
            </h2>

            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* Clinic Highlights Grid */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.about.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-[#159A8A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions / Read More */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073F82] text-white font-bold text-xs sm:text-sm hover:bg-[#171541] transition-all shadow-xs"
              >
                <span>{isRTL ? 'کلینک کا مکمل تعارف پڑھیں' : 'Read Full Clinic Story & Mission'}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>

            {/* Notice / Commitment */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0B74C9] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#073F82] font-medium leading-relaxed">
                {t.about.disclaimerNotice}
              </p>
            </div>
          </div>

          {/* Right Column: Structured Overview Box */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#171541] to-[#073F82] p-6 sm:p-8 text-white shadow-xl overflow-hidden">
              {/* Decorative circle */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#0B74C9]/20 rounded-full blur-2xl z-0"></div>

              <div className="relative space-y-6 z-10">
                <div className="border-b border-white/15 pb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-teal-300 border border-white/15 mb-3">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{isRTL ? CLINIC_INFO.nameUrdu : CLINIC_INFO.name}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    {isRTL ? 'معیاری و بنیادی طبی سہولیات' : 'Quality Primary Healthcare Center'}
                  </h3>
                  <p className="text-xs text-blue-200/90 mt-1">
                    {isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.full}
                  </p>
                </div>

                {/* Structured Overview Points */}
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-400/30">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">General OPD & Family Doctors</h4>
                      <p className="text-xs text-blue-200/80 mt-0.5">
                        Consultations for male, female, and pediatric patients with PMDC registered doctors.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 border border-blue-400/30">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Convenient Evening & Sunday Hours</h4>
                      <p className="text-xs text-blue-200/80 mt-0.5">
                        Mon–Sat: 4:00 PM – 11:00 PM (open late) • Sunday: 11:00 AM – 10:00 PM.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-400/30">
                      <Pill className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Indoor Pharmacy Setup</h4>
                      <p className="text-xs text-blue-200/80 mt-0.5">
                        Prescribed medications and essential supplies available on-site.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-blue-200">136-A, Hunza Block, Lahore</span>
                  <Link
                    to="/about"
                    className="text-xs font-bold text-teal-300 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>{isRTL ? 'مزید جانیے' : 'Learn More'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

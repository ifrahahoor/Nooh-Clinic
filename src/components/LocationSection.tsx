import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Navigation, Phone, ExternalLink, Clock, Building, ArrowRight } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  return (
    <section id="location" className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#073F82] border border-blue-200 shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-[#D52B3A]" />
            <span>{t.location.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.location.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.location.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Address Card & Direction details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200/90 space-y-6">
              
              {/* Address detail */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#D52B3A] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    {t.location.addressTitle}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#171541] leading-snug">
                    {isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.full}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {isRTL ? 'ہنزہ بلاک، علامہ اقبال ٹاؤن، لاہور' : 'Hunza Block, Allama Iqbal Town, Lahore'}
                  </p>
                </div>
              </div>

              {/* Phone detail */}
              <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#073F82] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    {t.location.phoneTitle}
                  </span>
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="text-base sm:text-lg font-extrabold text-[#0B74C9] hover:underline"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isRTL ? 'اپائنٹمنٹ اور معلومات کے لیے دستیاب' : 'Direct line for appointments & queries'}
                  </p>
                </div>
              </div>

              {/* Landmark & Access */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Building className="w-4 h-4 text-[#0B74C9]" />
                  <span>{t.location.landmarkTitle}</span>
                </div>
                <p className="leading-relaxed text-slate-600">
                  {t.location.landmarkDesc}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  id="location-get-directions-btn"
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.location.getDirections}</span>
                </a>

                <Link
                  to="/location"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <span>{isRTL ? 'تفصیلات دیکھیں' : 'Full Location Page'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>

            </div>
          </div>

          {/* Right Column: Google Maps Embed Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-md border border-slate-200">
              <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <iframe
                  title="Dr Nooh Clinic Map Location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(CLINIC_INFO.googleMapsEmbedQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="p-3 flex items-center justify-between text-xs text-slate-500">
                <span>136-A, Hunza Block, Allama Iqbal Town, Lahore</span>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0B74C9] hover:underline flex items-center gap-1"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

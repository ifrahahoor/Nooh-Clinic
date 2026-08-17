import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  MapPin,
  Navigation,
  Phone,
  MessageSquare,
  Building,
  Car,
  Compass,
  Clock,
  ExternalLink,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';

export const LocationPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const whatsappUrl = generateWhatsAppBookingUrl();

  const accessGuides = [
    {
      title: { en: 'From Wahdat Road / Multan Road', ur: 'وحدت روڈ یا ملتان روڈ سے' },
      desc: {
        en: 'Enter Allama Iqbal Town and proceed toward Hunza Block main road. Clinic 136-A is easily accessible.',
        ur: 'علامہ اقبال ٹاؤن میں داخل ہو کر ہنزہ بلاک کی مرکزی سڑک کی طرف آئیں۔ 136-اے کلینک تک رسائی انتہائی آسان ہے۔'
      }
    },
    {
      title: { en: 'From Moon Market & Khyber Block', ur: 'مون مارکیٹ اور خیبر بلاک سے' },
      desc: {
        en: 'A short 3-5 minute drive from Moon Market commercial hub into Hunza Block residential area.',
        ur: 'مون مارکیٹ کمرشل مرکز سے صرف 3 سے 5 منٹ کی مسافت پر ہنزہ بلاک میں واقع ہے۔'
      }
    },
    {
      title: { en: 'Parking & Entry', ur: 'پارکنگ اور آمد کی سہولت' },
      desc: {
        en: 'Street parking is conveniently available in front of and adjacent to the clinic for visiting families.',
        ur: 'کلینک کے باہر اور ساتھ سڑک پر گاڑی اور موٹر سائیکل پارکنگ کی پرسکون جگہ میسر ہے۔'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'کلینک کا پتہ' : 'Clinic Location'}
        title={t.location.heading}
        subtitle={t.location.subheading}
        breadcrumbs={[{ label: t.nav.location }]}
        bgImage={IMAGES.locationHero}
      />

      {/* Main Location Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Address Details (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Address Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
                
                {/* Full Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#D52B3A] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      {t.location.addressTitle}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#171541] leading-snug">
                      {isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.full}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {isRTL ? 'ہنزہ بلاک، علامہ اقبال ٹاؤن، لاہور، 54000' : 'Hunza Block, Allama Iqbal Town, Lahore, 54000'}
                    </p>
                  </div>
                </div>

                {/* Phone */}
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
                      {isRTL ? 'اپائنٹمنٹ اور معلومات کے لیے فون کریں' : 'Direct reception line'}
                    </p>
                  </div>
                </div>

                {/* Landmark Info */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Building className="w-4 h-4 text-[#0B74C9]" />
                    <span>{t.location.landmarkTitle}</span>
                  </div>
                  <p className="leading-relaxed text-slate-600">
                    {t.location.landmarkDesc}
                  </p>
                </div>

                {/* Map Directions Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    id="location-get-directions-btn"
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>{t.location.getDirections}</span>
                  </a>

                  <a
                    id="location-open-maps-btn"
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-slate-500" />
                    <span>{t.location.openInMaps}</span>
                  </a>
                </div>

              </div>

              {/* Quick Contact & WhatsApp Cards */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="p-4 rounded-2xl bg-blue-50 border border-blue-100 hover:border-blue-300 transition-all text-center space-y-1 block"
                >
                  <Phone className="w-5 h-5 text-[#0B74C9] mx-auto" />
                  <span className="font-bold text-xs text-[#073F82] block">
                    {isRTL ? 'کال کریں' : 'Call Reception'}
                  </span>
                  <span className="text-[11px] text-slate-500">{CLINIC_INFO.phone}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366] transition-all text-center space-y-1 block"
                >
                  <MessageSquare className="w-5 h-5 text-[#25D366] mx-auto" />
                  <span className="font-bold text-xs text-slate-800 block">
                    {isRTL ? 'واٹس ایپ' : 'WhatsApp'}
                  </span>
                  <span className="text-[11px] text-slate-500">{isRTL ? 'میسج بھیجیں' : 'Send Message'}</span>
                </a>
              </div>

            </div>

            {/* Right Column: Google Maps Embed + Area Guide (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Map Embed Frame */}
              <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-sm border border-slate-200">
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-100">
                  <iframe
                    title="Dr Nooh Clinic Location Map"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(CLINIC_INFO.googleMapsEmbedQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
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

              {/* Clinic Facade Exterior Photo Card */}
              <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Building className="w-4 h-4 text-[#0B74C9]" />
                    <span>{isRTL ? 'کلینک کی بیرونی تصویر اور پہچان' : 'Clinic Entrance & Street View'}</span>
                  </h3>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Hunza Block Main Entrance
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src={IMAGES.clinicExterior}
                    alt="Dr Nooh Clinic Building Facade and Entrance"
                    referrerPolicy="no-referrer"
                    className="w-full h-56 sm:h-64 object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171541]/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 right-4 text-white text-xs">
                    <p className="font-bold">{isRTL ? 'ڈاکٹر نوح کلینک - 136-A ہنزہ بلاک' : 'Dr Nooh Clinic - 136-A, Hunza Block'}</p>
                    <p className="text-[11px] text-blue-200">{isRTL ? 'علامہ اقبال ٹاؤن، لاہور (ڈاکٹر محمد نوح & ڈاکٹر زہا ثناء)' : 'Allama Iqbal Town, Lahore • Consultation OPD & Indoor Pharmacy'}</p>
                  </div>
                </div>
              </div>

              {/* Area Access Guide Cards */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#0B74C9]" />
                  <span>{isRTL ? 'راستہ اور رسائی کی رہنمائی' : 'Neighborhood Access & Driving Guide'}</span>
                </h3>

                <div className="space-y-3">
                  {accessGuides.map((guide, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 space-y-1 text-xs sm:text-sm"
                    >
                      <div className="font-bold text-[#171541] flex items-center gap-2">
                        <Car className="w-3.5 h-3.5 text-[#159A8A]" />
                        <span>{guide.title[language]}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-xs">
                        {guide.desc[language]}
                      </p>
                    </div>
                  ))}
                </div>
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

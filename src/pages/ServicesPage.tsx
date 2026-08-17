import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_SERVICES, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  Stethoscope,
  Users,
  Baby,
  HeartHandshake,
  ShieldPlus,
  Activity,
  Bandage,
  Pill,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Phone,
  Sparkles
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Stethoscope,
  Users,
  Baby,
  HeartHandshake,
  ShieldPlus,
  Activity,
  Bandage,
  Pill
};

const serviceImageMap: Record<string, string> = {
  'general-opd': IMAGES.services.generalOpd,
  'family-medicine': IMAGES.services.familyMedicine,
  'child-health': IMAGES.services.childHealth,
  'womens-health': IMAGES.services.womensHealth,
  'vaccination': IMAGES.services.vaccination,
  'bp-diabetes-care': IMAGES.services.bpDiabetes,
  'minor-procedures': IMAGES.services.minorProcedures,
  'indoor-pharmacy': IMAGES.services.indoorPharmacy
};

export const ServicesPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: { en: 'All Services', ur: 'تمام خدمات' } },
    { id: 'primary', label: { en: 'Primary & Family Care', ur: 'بنیادی و فیملی کیئر' } },
    { id: 'maternal-child', label: { en: 'Child & Women Health', ur: 'بچوں اور خواتین کی صحت' } },
    { id: 'preventive', label: { en: 'Preventive & Chronic Care', ur: 'حفاظتی اور شوگر/بی پی' } }
  ];

  const filteredServices = CLINIC_SERVICES.filter((srv) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'primary') return ['general-opd', 'family-medicine', 'indoor-pharmacy'].includes(srv.id);
    if (selectedCategory === 'maternal-child') return ['child-health', 'womens-health'].includes(srv.id);
    if (selectedCategory === 'preventive') return ['vaccination', 'bp-diabetes-care', 'minor-procedures'].includes(srv.id);
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'کلینک کی خدمات' : 'Outpatient Services'}
        title={t.services.heading}
        subtitle={t.services.subheading}
        breadcrumbs={[{ label: t.nav.services }]}
        bgImage={IMAGES.services.generalOpd}
      />

      {/* Main Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#073F82] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label[language]}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const IconComponent = iconMap[service.iconName] || Stethoscope;
              const imgUrl = serviceImageMap[service.id] || IMAGES.services.generalOpd;

              return (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {/* Visual Card Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={service.title.en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171541]/80 via-transparent to-transparent" />
                      
                      {/* Category Tag */}
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#171541]/80 backdrop-blur-md text-teal-300 text-xs font-bold border border-white/20">
                        {service.tag[language]}
                      </span>

                      {/* Icon */}
                      <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white text-[#0B74C9] flex items-center justify-center shadow-lg">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold text-[#171541] group-hover:text-[#0B74C9] transition-colors">
                        {service.title[language]}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription[language]}
                      </p>

                      {/* What it involves bullet points preview */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        {service.whatItInvolves[language].slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#159A8A] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-6 pt-0 border-t border-slate-100/60 mt-4 flex items-center justify-between gap-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#073F82] hover:text-[#0B74C9] transition-colors"
                    >
                      <span>{t.services.learnMore}</span>
                      <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    </Link>

                    <Link
                      to={`/appointment?service=${encodeURIComponent(service.title.en)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-[#073F82] text-[#073F82] hover:text-white text-xs font-bold transition-all"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isRTL ? 'بکنگ' : 'Book'}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Need help deciding banner */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-[#171541] to-[#073F82] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                {isRTL ? 'طبی رہنمائی' : 'Not Sure Which Service You Need?'}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {isRTL
                  ? 'ہمارے جنرل او پی ڈی میں معائنہ کروائیں'
                  : 'Start with a General OPD Consultation'}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl">
                {isRTL
                  ? 'ہمارے کوالیفائیڈ ڈاکٹرز آپ کی علامات کا جائزہ لے کر مناسب ترین طریقہ علاج تجویز کریں گے۔'
                  : 'Our qualified family physicians will evaluate your symptoms and provide an accurate, personalized care plan.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] text-white font-bold text-sm shadow hover:opacity-95"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.nav.bookAppointment}</span>
              </Link>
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

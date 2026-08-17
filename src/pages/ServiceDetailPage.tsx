import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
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
  CheckCircle2,
  Calendar,
  Phone,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Building,
  HelpCircle
} from 'lucide-react';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';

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

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, isRTL } = useLanguage();

  const service = CLINIC_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const IconComponent = iconMap[service.iconName] || Stethoscope;
  const imgUrl = serviceImageMap[service.id] || IMAGES.services.generalOpd;
  const whatsappUrl = generateWhatsAppBookingUrl();
  const otherServices = CLINIC_SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={service.tag[language]}
        title={service.title[language]}
        subtitle={service.shortDescription[language]}
        breadcrumbs={[
          { label: t.nav.services, path: '/services' },
          { label: service.title[language] }
        ]}
        bgImage={imgUrl}
      />

      {/* Main Content Layout */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Main Content Column (8 cols) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Featured Visual Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 h-80 sm:h-96">
                <img
                  src={imgUrl}
                  alt={service.title.en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171541]/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#0B74C9] flex items-center justify-center shadow-lg">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                        {service.title[language]}
                      </h2>
                      <span className="text-xs text-teal-300 font-semibold">
                        DR NOOH CLINIC • ALLAMA IQBAL TOWN
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* In-Depth Overview */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-4 shadow-sm">
                <h3 className="text-xl font-bold text-[#171541]">
                  {isRTL ? 'تفصیلی طبی جائزہ' : 'Detailed Clinical Overview'}
                </h3>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                  {service.fullDescription[language]}
                </p>
              </div>

              {/* Who Benefits */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B74C9] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#171541]">
                    {isRTL ? 'یہ سروس کن مریضوں کے لیے مفید ہے؟' : 'Who May Benefit From This Service'}
                  </h3>
                </div>

                <div className="space-y-3">
                  {service.whoBenefits[language].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-sm sm:text-base text-slate-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#159A8A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What It Involves */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#159A8A] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#171541]">
                    {isRTL ? 'معائنے یا پروسیجر میں کیا شامل ہے؟' : 'What the Consultation Involves'}
                  </h3>
                </div>

                <div className="space-y-3">
                  {service.whatItInvolves[language].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-teal-50/50 border border-teal-100 text-sm sm:text-base text-slate-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#0B74C9] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indoor Pharmacy Notice if relevant */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 flex items-start gap-4 text-xs sm:text-sm text-[#073F82]">
                <Pill className="w-6 h-6 text-[#0B74C9] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-base mb-1">
                    {isRTL ? 'کلینک کے اندر انڈور فارمیسی کی دستیابی' : 'On-Site Indoor Pharmacy Available'}
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {isRTL
                      ? 'معائنے کے فوری بعد کلینک میں موجود انڈور فارمیسی سے تجویز کردہ مستند ادویات باآسانی حاصل کریں۔'
                      : 'Prescribed genuine medicines and healthcare essentials are readily available at our on-site indoor pharmacy right after your consultation.'}
                  </p>
                </div>
              </div>

              {/* Back to all services */}
              <div className="pt-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#073F82] hover:text-[#0B74C9]"
                >
                  <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  <span>{t.services.allServices}</span>
                </Link>
              </div>

            </div>

            {/* Right Sidebar Column (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Booking CTA Card */}
              <div className="bg-gradient-to-br from-[#171541] to-[#073F82] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                    {isRTL ? 'اپائنٹمنٹ بکنگ' : 'Book Consultation'}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">
                    {isRTL ? 'اس سروس کے لیے وقت لیں' : `Book for ${service.title.en}`}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    {isRTL
                      ? 'کلینک میں معائنے کے لیے آن لائن فارم یا فون کے ذریعے رابطہ فرمائیں۔'
                      : 'Submit an appointment request or contact our reception directly for immediate assistance.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    to={`/appointment?service=${encodeURIComponent(service.title.en)}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] hover:opacity-95 text-white font-bold text-sm shadow-md transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.nav.bookAppointment}</span>
                  </Link>

                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-teal-300" />
                    <span>{CLINIC_INFO.phone}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-bold text-xs border border-[#25D366]/30 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{isRTL ? 'واٹس ایپ پر میسج بھیجیں' : 'WhatsApp Us'}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 text-xs text-blue-200 space-y-1">
                  <div className="font-bold text-white">136-A, Hunza Block</div>
                  <div>Allama Iqbal Town, Lahore, 54000</div>
                </div>
              </div>

              {/* Other Services Navigation List */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
                  {isRTL ? 'دیگر طبی خدمات' : 'Other Healthcare Services'}
                </h4>
                <div className="space-y-1.5">
                  {otherServices.map((other) => {
                    const OtherIcon = iconMap[other.iconName] || Stethoscope;
                    return (
                      <Link
                        key={other.slug}
                        to={`/services/${other.slug}`}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-blue-50 text-slate-700 hover:text-[#073F82] transition-colors group text-xs sm:text-sm font-medium"
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <OtherIcon className="w-4 h-4 text-[#0B74C9] shrink-0" />
                          <span className="truncate">{other.title[language]}</span>
                        </div>
                        <ArrowRight className={`w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B74C9] transition-colors shrink-0 ${isRTL ? 'rotate-180' : ''}`} />
                      </Link>
                    );
                  })}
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

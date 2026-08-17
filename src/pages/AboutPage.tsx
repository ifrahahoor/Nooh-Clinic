import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  Shield,
  Heart,
  Users,
  Clock,
  CheckCircle2,
  Stethoscope,
  Building,
  Activity,
  Award,
  Sparkles,
  MapPin,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: { en: 'Patient-Centered Compassion', ur: 'مریض کی ہمدردانہ دیکھ بھال' },
      desc: {
        en: 'We listen attentively to your health concerns, ensuring every patient is treated with dignity, warmth, and respect.',
        ur: 'ہم آپ کی صحت کی باتوں کو توجہ سے سنتے ہیں اور ہر مریض کو عزت اور اخلاص کے ساتھ طبی رہنمائی دیتے ہیں۔'
      }
    },
    {
      icon: Shield,
      title: { en: 'Evidence-Based Practice', ur: 'مستند اور تصدیق شدہ طریقہ علاج' },
      desc: {
        en: 'Our clinical assessments follow modern primary care guidelines, avoiding unnecessary prescriptions and focusing on genuine wellness.',
        ur: 'ہمارا معائنہ جدید میڈیکل اصولوں کے مطابق ہے جس میں غیر ضروری ادویات سے پرہیز اور حقیقی شفاء پر توجہ دی جاتی ہے۔'
      }
    },
    {
      icon: Users,
      title: { en: 'Holistic Family Focus', ur: 'پورے خاندان کے لیے جامع سہولت' },
      desc: {
        en: 'From infants and school-going children to parents and grandparents, we look after the health of your entire household.',
        ur: 'نوزائیدہ بچوں سے لے کر اسکول کے بچوں، والدین اور بزرگوں تک، ہم پورے خاندان کی صحت کا تحفظ کرتے ہیں۔'
      }
    },
    {
      icon: Clock,
      title: { en: 'Convenient Accessibility', ur: 'آسان اور شام کے اوقات' },
      desc: {
        en: 'Evening consultation timings and Sunday hours make healthcare easily accessible without missing your daytime work or study.',
        ur: 'شام کے تفصیلی اوقات اور اتوار کی او پی ڈی آپ کو کام اور اسکول کے بعد بھی ڈاکٹر تک رسائی فراہم کرتی ہے۔'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'ڈاکٹر نوح کلینک' : 'About Dr Nooh Clinic'}
        title={t.about.heading}
        subtitle={t.about.p1}
        breadcrumbs={[{ label: t.nav.about }]}
        bgImage={IMAGES.aboutHero}
      />

      {/* Main Narrative & Clinic Mission */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src={IMAGES.heroFamily}
                  alt="Dr Nooh Clinic Family Healthcare Consultation"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171541]/80 via-transparent to-transparent" />

                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg text-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B74C9] to-[#159A8A] flex items-center justify-center text-white shrink-0">
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-[#171541]">
                        136-A, Hunza Block
                      </div>
                      <div className="text-xs text-slate-600">
                        Allama Iqbal Town, Lahore, 54000
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 text-[#073F82] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#0B74C9]" />
                <span>{isRTL ? 'ہمارا منشور' : 'Our Practice Philosophy'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171541] leading-tight">
                {isRTL
                  ? 'لاہور کے شہریوں کے لیے جدید، محفوظ اور قابلِ اعتماد بنیادی علاج'
                  : 'Dedicated to Excellence in Neighborhood Family Medicine'}
              </h2>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {t.about.p1}
              </p>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {t.about.p2}
              </p>

              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 text-xs sm:text-sm text-[#073F82] flex items-start gap-3">
                <Award className="w-5 h-5 text-[#0B74C9] shrink-0 mt-0.5" />
                <p className="font-medium">{t.about.disclaimerNotice}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Pillar Cards */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold tracking-wider text-[#0B74C9] uppercase">
              {isRTL ? 'ہماری بنیادی اقدار' : 'What Defines Us'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171541]">
              {isRTL ? 'مریض کا اعتماد ہماری اولین ترجیح' : 'Our Principles of Healthcare'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {isRTL
                ? 'ہم مریض اور ڈاکٹر کے درمیان مخلصانہ تعلق اور بروقت درست رہنمائی پر یقین رکھتے ہیں۔'
                : 'Guided by high clinical standards, ethical medical conduct, and genuine community commitment.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all space-y-3 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-[#0B74C9] text-[#0B74C9] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#171541]">
                    {v.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {v.desc[language]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Highlights Checklist */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#171541] to-[#073F82] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
            <div className="max-w-3xl mb-8 space-y-3">
              <span className="text-xs font-extrabold tracking-wider text-teal-300 uppercase">
                {isRTL ? 'کلینک کی خصوصیات' : 'Clinic Facilities'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isRTL ? 'ڈاکٹر نوح کلینک کی اہم سہولیات' : 'What You Can Expect at Our Clinic'}
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base">
                {isRTL
                  ? 'تمام ضروری بنیادی طبی سہولیات علامہ اقبال ٹاؤن لاہور میں ایک ہی مقام پر۔'
                  : 'Comprehensive primary care, structured health reviews, and reliable outpatient solutions.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.about.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-blue-200">
                <MapPin className="w-4 h-4 text-teal-300" />
                <span>136-A, Hunza Block, Allama Iqbal Town, Lahore</span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/doctors"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#171541] font-bold text-xs sm:text-sm hover:bg-teal-50 transition-colors"
                >
                  <span>{t.nav.doctors}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500/20 text-teal-200 border border-teal-400/30 font-bold text-xs sm:text-sm hover:bg-teal-500/30 transition-colors"
                >
                  <span>{t.nav.services}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-wider text-[#0B74C9] uppercase">
                {t.doctors.sectionTitle}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171541] mt-1">
                {t.doctors.heading}
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B74C9] hover:underline"
            >
              <span>{isRTL ? 'ڈاکٹرز کی مکمل تفصیل دیکھیں' : 'View Full Doctor Profiles'}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#073F82] to-[#0B74C9] text-white flex items-center justify-center font-extrabold text-xl shadow-md">
                      {doc.name.en.charAt(4) || 'D'}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#171541]">
                        {doc.name[language]}
                      </h3>
                      <div className="text-xs font-semibold text-[#0B74C9]">
                        {doc.qualifications}
                      </div>
                      <div className="text-xs text-slate-500">
                        {doc.specialty[language]}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {doc.bio[language]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {doc.timingNote[language]}
                  </span>
                  <Link
                    to={`/doctors#${doc.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073F82] hover:text-[#0B74C9]"
                  >
                    <span>{t.doctors.viewProfile}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </div>
            ))}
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

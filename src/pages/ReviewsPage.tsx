import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PATIENT_REVIEWS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  Star,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Quote,
  CheckCircle2,
  Heart,
  Award,
  Users
} from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  const trustHighlights = [
    {
      icon: ShieldCheck,
      title: { en: 'Authentic Local Patients', ur: 'حقیقی مریضوں کے تاثرات' },
      desc: {
        en: 'Reviews are directly sourced from verified patients visiting Dr Nooh Clinic in Allama Iqbal Town.',
        ur: 'یہ آراء علامہ اقبال ٹاؤن لاہور میں کلینک آنے والے تصدیق شدہ مریضوں کی ہیں۔'
      }
    },
    {
      icon: Heart,
      title: { en: 'Ethical & Attentive Care', ur: 'ہمدردانہ اور مخلصانہ رویہ' },
      desc: {
        en: 'Patients consistently value our attentive listening, clear diagnosis, and avoid unnecessary medical tests.',
        ur: 'مریض ہمارے ڈاکٹرز کے توجہ سے سننے اور غیر ضروری ٹیسٹوں سے بچاؤ کو سراہتے ہیں۔'
      }
    },
    {
      icon: Award,
      title: { en: '5.0 Star Google Rating', ur: '5.0 اسٹار گوگل ریٹنگ' },
      desc: {
        en: 'Consistent top-tier feedback from families across Lahore seeking trustworthy primary healthcare.',
        ur: 'بنیادی طبی علاج کے لیے آنے والے خاندانوں کا مستقل اور شاندار اعتماد۔'
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'مریضوں کے تاثرات' : 'Patient Reviews'}
        title={t.reviews.heading}
        subtitle={t.reviews.subheading}
        breadcrumbs={[{ label: t.nav.reviews }]}
        bgImage={IMAGES.reviewsHero}
      />

      {/* Main Reviews Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Overall Rating Banner */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-white flex flex-col items-center justify-center shadow-lg">
                <span className="text-3xl font-extrabold leading-none">5.0</span>
                <div className="flex text-white mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold mb-1">
                  <span>Google Business Profile</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#171541]">
                  {isRTL ? 'لاہور میں مریضوں کا مکمل اعتماد' : '100% Top-Rated Patient Experience'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {isRTL
                    ? 'ہنزہ بلاک علامہ اقبال ٹاؤن میں فیملی ہیلتھ کیئر کے لیے تصدیق شدہ گوگل ریویوز'
                    : 'Based on authentic public reviews on Google Maps'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow transition-all"
              >
                <span>{t.reviewCta.leaveBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <span>{t.reviewCta.viewAllBtn}</span>
              </a>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PATIENT_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md hover:border-blue-300 transition-all group"
              >
                <div className="space-y-4">
                  {/* Top rating & Google badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B74C9] bg-blue-50 px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#159A8A]" />
                      <span>Google Verified</span>
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium italic relative pt-2">
                    "{review.comment[language]}"
                  </p>
                </div>

                {/* Author footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#073F82] to-[#0B74C9] text-white flex items-center justify-center font-bold text-xs">
                      {review.author.charAt(0)}
                    </div>
                    <span className="font-bold text-slate-800">{review.author}</span>
                  </div>
                  <span className="text-[11px]">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Highlights Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {trustHighlights.map((th, idx) => {
              const Icon = th.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2.5 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B74C9] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#171541]">
                    {th.title[language]}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {th.desc[language]}
                  </p>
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

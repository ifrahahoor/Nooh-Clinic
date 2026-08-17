import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_POSTS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  BookOpen,
  Clock,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Phone,
  MessageSquare,
  ShieldAlert,
  Share2,
  HeartPulse,
  CheckCircle2
} from 'lucide-react';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, isRTL } = useLanguage();

  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const otherPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const whatsappUrl = generateWhatsAppBookingUrl();

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={post.category[language]}
        title={post.title[language]}
        subtitle={post.excerpt[language]}
        breadcrumbs={[
          { label: t.nav.healthWellness, path: '/blog' },
          { label: post.title[language] }
        ]}
        bgImage={IMAGES.blogHero}
      />

      {/* Main Article Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Column (8 cols) */}
            <article className="lg:col-span-8 space-y-8">
              
              {/* Article Meta Bar */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B74C9] flex items-center justify-center font-bold">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#171541] block">
                      Dr Nooh Clinic Medical Advisory
                    </span>
                    <span className="text-xs text-slate-500">
                      Hunza Block, Allama Iqbal Town, Lahore
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Article Main Text */}
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171541] leading-tight">
                  {post.title[language]}
                </h2>

                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-sm text-[#073F82] italic">
                  "{post.excerpt[language]}"
                </div>

                <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed pt-2">
                  {post.content[language].map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Educational Disclaimer */}
                <div className="mt-8 p-6 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block mb-1">
                      {isRTL ? 'طبی آگاہی نوٹ:' : 'Patient Educational Notice:'}
                    </span>
                    <p className="leading-relaxed">
                      {isRTL
                        ? 'یہ معلومات صرف عام صحت کی آگاہی کے لیے فراہم کی گئی ہیں اور یہ کسی ڈاکٹر کے براہِ راست ذاتی معائنے یا نسخے کا نعم البدل نہیں ہیں۔ بیماری کی صورت میں ڈاکٹر سے رجوع کریں۔'
                        : 'This article is intended purely for general health education and does not constitute formal medical diagnosis or individual treatment. Always consult a qualified medical professional for personal clinical concerns.'}
                    </p>
                  </div>
                </div>

                {/* Back to Blog List */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#073F82] hover:text-[#0B74C9]"
                  >
                    <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    <span>{isRTL ? 'تمام مضامین کی طرف واپس جائیں' : 'Back to All Articles'}</span>
                  </Link>

                  <Link
                    to="/appointment"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#073F82] text-white font-bold text-xs sm:text-sm hover:bg-[#171541] transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.nav.bookAppointment}</span>
                  </Link>
                </div>
              </div>

            </article>

            {/* Right Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              
              {/* Consultation Card */}
              <div className="bg-gradient-to-br from-[#171541] to-[#073F82] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                    {isRTL ? 'ڈاکٹر سے مشورہ' : 'Expert Consultation'}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">
                    {isRTL ? 'اپنے معالج سے رہنمائی حاصل کریں' : 'Consult Our Family Physicians'}
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    {isRTL
                      ? 'علامات کے تفصیلی معائنے کے لیے ڈاکٹر نوح کلینک میں وقت بک کروائیں۔'
                      : 'Schedule an in-person primary consultation with Dr. Muhammad Nooh or Dr. Zuha Sana.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    to="/appointment"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] text-white font-bold text-sm shadow hover:opacity-95"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.nav.bookAppointment}</span>
                  </Link>

                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20"
                  >
                    <Phone className="w-4 h-4 text-teal-300" />
                    <span>{CLINIC_INFO.phone}</span>
                  </a>
                </div>
              </div>

              {/* Related Articles List */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {isRTL ? 'دیگر مفید مضامین' : 'Related Health Guides'}
                </h4>

                <div className="space-y-3">
                  {otherPosts.map((other) => (
                    <Link
                      key={other.id}
                      to={`/blog/${other.slug}`}
                      className="p-3 rounded-2xl hover:bg-blue-50 block transition-colors group"
                    >
                      <span className="text-[10px] font-bold text-[#0B74C9] uppercase block mb-1">
                        {other.category[language]}
                      </span>
                      <h5 className="font-bold text-xs sm:text-sm text-[#171541] group-hover:text-[#0B74C9] transition-colors leading-snug line-clamp-2">
                        {other.title[language]}
                      </h5>
                    </Link>
                  ))}
                </div>
              </div>

            </aside>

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

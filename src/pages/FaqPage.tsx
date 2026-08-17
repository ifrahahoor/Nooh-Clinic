import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FAQS, CLINIC_INFO } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import {
  HelpCircle,
  ChevronDown,
  Search,
  Phone,
  MessageSquare,
  Sparkles,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';

export const FaqPage: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2', 'faq-3']);
  const [searchQuery, setSearchQuery] = useState('');
  const whatsappUrl = generateWhatsAppBookingUrl();

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = [
    { id: 'all', label: t.faq.allTab },
    { id: 'timings', label: t.faq.timingsTab },
    { id: 'services', label: t.faq.servicesTab },
    { id: 'appointment', label: t.faq.appointmentTab }
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const qText = faq.question[language].toLowerCase();
    const aText = faq.answer[language].toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      qText.includes(searchQuery.toLowerCase()) ||
      aText.includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'اکثر پوچھے گئے سوالات' : 'Frequently Asked Questions'}
        title={t.faq.heading}
        subtitle={t.faq.subheading}
        breadcrumbs={[{ label: t.nav.faqs }]}
        bgImage={IMAGES.faqHero}
      />

      {/* Main FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Search Box */}
          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRTL ? 'سوال تلاش کریں (مثلاً: اوقات، ڈاکٹر، فیس، ادویات)...' : 'Search question (e.g. timings, doctor, pharmacy)...'}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 shadow-xs outline-none"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`faq-page-tab-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#073F82] text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 text-sm space-y-3">
                <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
                <p>{isRTL ? 'کوئی سوال نہیں ملا۔ آپ براہ راست فون پر معلومات لے سکتے ہیں۔' : 'No matching questions found. Feel free to contact our reception directly.'}</p>
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#073F82] text-white font-bold text-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openIds.includes(faq.id);

                return (
                  <div
                    key={faq.id}
                    id={`faq-item-${faq.id}`}
                    className={`rounded-3xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'border-[#0B74C9]/60 bg-white shadow-md'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className="font-extrabold text-base sm:text-lg text-[#171541] leading-snug">
                        {faq.question[language]}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen ? 'bg-[#073F82] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-0 border-t border-slate-100 text-slate-700 text-sm sm:text-base leading-relaxed animate-fadeIn mt-2">
                        <p className="pt-2">{faq.answer[language]}</p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Have another question? */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-[#171541] to-[#073F82] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-xl font-extrabold">
                {isRTL ? 'کوئی اور سوال پوچھنا چاہتے ہیں؟' : 'Have a Specific Question?'}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/90 max-w-md">
                {isRTL
                  ? 'ہمارے نمائندے سے واٹس ایپ یا فون کے ذریعے بلا جھجھک رہنمائی حاصل کریں۔'
                  : 'Contact Dr Nooh Clinic directly via phone or WhatsApp for prompt answers.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-slate-900 font-extrabold text-xs sm:text-sm shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isRTL ? 'واٹس ایپ' : 'WhatsApp'}</span>
              </a>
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

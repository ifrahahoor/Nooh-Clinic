import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQS } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { HelpCircle, ChevronDown, Sparkles, ArrowRight } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-3']);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQS.filter((faq) => {
    return activeCategory === 'all' || faq.category === activeCategory;
  });

  return (
    <section id="faqs" className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#073F82] border border-blue-200">
            <HelpCircle className="w-3.5 h-3.5 text-[#0B74C9]" />
            <span>{t.faq.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.faq.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t.faq.subheading}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: 'all', label: t.faq.allTab },
            { id: 'timings', label: t.faq.timingsTab },
            { id: 'services', label: t.faq.servicesTab },
            { id: 'appointment', label: t.faq.appointmentTab }
          ].map((cat) => (
            <button
              key={cat.id}
              id={`faq-tab-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#073F82] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.slice(0, 5).map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#0B74C9]/60 bg-blue-50/20 shadow-xs'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-sm sm:text-base text-[#171541] leading-snug">
                    {faq.question[language]}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'bg-[#073F82] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80 mt-1">
                    <p className="pt-3">{faq.answer[language]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Link to all FAQs */}
        <div className="mt-8 text-center">
          <Link
            to="/faqs"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#073F82] hover:text-[#0B74C9] hover:underline"
          >
            <span>{isRTL ? 'تمام سوالات اور جوابات دیکھیں' : 'View All Frequently Asked Questions & Answers'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

      </div>
    </section>
  );
};

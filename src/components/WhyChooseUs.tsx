import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Users, Clock, Stethoscope, Baby, HeartHandshake, MapPin, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const iconMap = [
    { icon: Users, color: 'text-[#073F82]', bg: 'bg-blue-50' },
    { icon: Clock, color: 'text-[#159A8A]', bg: 'bg-teal-50' },
    { icon: Stethoscope, color: 'text-[#0B74C9]', bg: 'bg-cyan-50' },
    { icon: Baby, color: 'text-[#2B8A3E]', bg: 'bg-emerald-50' },
    { icon: HeartHandshake, color: 'text-[#073F82]', bg: 'bg-indigo-50' },
    { icon: MapPin, color: 'text-[#D52B3A]', bg: 'bg-red-50' }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F5F8FC] border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#073F82] border border-blue-200 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#159A8A]" />
            <span>{t.whyChooseUs.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.whyChooseUs.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.whyChooseUs.subheading}
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChooseUs.cards.map((card, index) => {
            const item = iconMap[index % iconMap.length];
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-md border border-slate-200/80 hover:border-[#0B74C9]/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#171541] group-hover:text-[#073F82] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0B74C9]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#159A8A]"></span>
                  <span>Dr Nooh Clinic Care</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

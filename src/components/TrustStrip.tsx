import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Stethoscope, Users, Baby, HeartHandshake, ArrowRight } from 'lucide-react';

interface TrustStripProps {
  onSelectService?: (serviceId: string) => void;
}

export const TrustStrip: React.FC<TrustStripProps> = ({ onSelectService }) => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const trustCards = [
    {
      id: 'general-opd',
      title: t.trustStrip.generalOpd.title,
      desc: t.trustStrip.generalOpd.desc,
      icon: Stethoscope,
      accentColor: 'from-[#073F82] to-[#0B74C9]',
      iconBg: 'bg-blue-100 text-[#073F82]'
    },
    {
      id: 'family-medicine',
      title: t.trustStrip.familyMedicine.title,
      desc: t.trustStrip.familyMedicine.desc,
      icon: Users,
      accentColor: 'from-[#0B74C9] to-[#159A8A]',
      iconBg: 'bg-teal-100 text-[#159A8A]'
    },
    {
      id: 'child-health',
      title: t.trustStrip.childHealth.title,
      desc: t.trustStrip.childHealth.desc,
      icon: Baby,
      accentColor: 'from-[#159A8A] to-[#2B8A3E]',
      iconBg: 'bg-emerald-100 text-[#2B8A3E]'
    },
    {
      id: 'womens-health',
      title: t.trustStrip.womensHealth.title,
      desc: t.trustStrip.womensHealth.desc,
      icon: HeartHandshake,
      accentColor: 'from-[#073F82] to-[#159A8A]',
      iconBg: 'bg-indigo-100 text-[#073F82]'
    }
  ];

  const handleCardClick = (cardId: string) => {
    if (onSelectService) {
      onSelectService(cardId);
    } else {
      navigate(`/services/${cardId}`);
    }
  };

  return (
    <section className="relative -mt-8 sm:-mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trustCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              id={`trust-card-${card.id}`}
              onClick={() => handleCardClick(card.id)}
              className="text-left bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/60 border border-slate-200/80 hover:border-[#0B74C9]/40 hover:shadow-xl transition-all group cursor-pointer w-full"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-extrabold text-base text-[#171541] group-hover:text-[#0B74C9] transition-colors leading-tight flex items-center justify-between">
                    <span>{card.title}</span>
                    <ArrowRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#0B74C9] transition-opacity ${isRTL ? 'rotate-180' : ''}`} />
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    {card.desc}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

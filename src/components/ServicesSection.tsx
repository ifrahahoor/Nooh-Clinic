import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ClinicService } from '../types';
import { CLINIC_SERVICES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { ServiceModal } from './ServiceModal';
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
  Calendar,
  Sparkles
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenAppointment?: (doctor?: string, service?: string) => void;
}

const getServiceIcon = (name: string) => {
  switch (name) {
    case 'Stethoscope': return Stethoscope;
    case 'Users': return Users;
    case 'Baby': return Baby;
    case 'HeartHandshake': return HeartHandshake;
    case 'ShieldPlus': return ShieldPlus;
    case 'Activity': return Activity;
    case 'Bandage': return Bandage;
    case 'Pill': return Pill;
    default: return Stethoscope;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenAppointment }) => {
  const { language, t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);

  const handleBook = (doctor?: string, serviceSlug?: string) => {
    if (onOpenAppointment) {
      onOpenAppointment(doctor, serviceSlug);
    } else {
      navigate('/appointment', { state: { appointmentType: serviceSlug, preferredDoctor: doctor } });
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#073F82] border border-blue-200 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#159A8A]" />
            <span>{t.services.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.services.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.services.subheading}
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_SERVICES.map((service) => {
            const Icon = getServiceIcon(service.iconName);

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-white rounded-3xl p-6 shadow-xs hover:shadow-xl border border-slate-200 hover:border-[#0B74C9]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#073F82] group-hover:bg-[#073F82] group-hover:text-teal-300 transition-colors flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {service.tag[language]}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <div>
                    <h3 className="text-lg font-bold text-[#171541] group-hover:text-[#0B74C9] transition-colors leading-snug">
                      <Link to={`/services/${service.slug}`} className="hover:underline">
                        {service.title[language]}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {service.shortDescription[language]}
                    </p>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <Link
                    to={`/services/${service.slug}`}
                    className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#073F82] bg-blue-50 hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>

                  <button
                    id={`book-service-btn-${service.id}`}
                    onClick={() => handleBook(undefined, service.slug)}
                    className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:text-white hover:bg-[#073F82] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.services.bookService}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Services Button */}
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-300 hover:border-[#0B74C9] text-[#073F82] hover:text-[#0B74C9] font-bold text-xs sm:text-sm shadow-xs hover:shadow transition-all"
          >
            <span>{isRTL ? 'تمام خدمات اور طریقہ کار تفصیل سے دیکھیں' : 'Explore All Clinical Services in Detail'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        {/* Modal Popup */}
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookService={(slug) => handleBook(undefined, slug)}
        />

      </div>
    </section>
  );
};

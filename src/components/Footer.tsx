import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';
import { ClinicLogo } from './ClinicLogo';
import { MapPin, Phone, MessageSquare, Navigation, ShieldAlert, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const whatsappUrl = generateWhatsAppBookingUrl();

  const quickLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/doctors', label: t.nav.doctors },
    { path: '/services', label: t.nav.services },
    { path: '/hours', label: t.nav.hours },
    { path: '/reviews', label: t.nav.reviews },
    { path: '/location', label: t.nav.location },
    { path: '/faqs', label: t.nav.faqs },
    { path: '/blog', label: t.nav.healthWellness },
    { path: '/appointment', label: t.nav.bookAppointment }
  ];

  return (
    <footer className="bg-[#171541] text-white pt-16 pb-24 sm:pb-16 border-t border-blue-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Tagline (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <ClinicLogo variant="white" size="md" />
            </Link>
            
            <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-blue-200 space-y-1">
              <span className="font-bold text-white block">
                {isRTL ? 'مقام اور رسائی:' : 'Clinic Location:'}
              </span>
              <p>{isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.full}</p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {quickLinks.slice(0, 6).map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-teal-300 transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {CLINIC_SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-teal-300 transition-colors inline-flex items-center gap-1 group truncate max-w-full"
                  >
                    <span className="truncate">{service.title[language]}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-teal-400 transition-opacity shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Direct CTAs (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
              {t.footer.contactTitle}
            </h4>

            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="flex items-center gap-2 text-white font-extrabold hover:text-teal-300 transition-colors text-base"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2 text-xs text-blue-200">
                <MapPin className="w-4 h-4 text-[#159A8A] shrink-0 mt-0.5" />
                <span>136-A, Hunza Block, Allama Iqbal Town, Lahore</span>
              </div>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                id="footer-call-btn"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-teal-300" />
                <span>{t.footer.call}</span>
              </a>

              <a
                id="footer-whatsapp-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-xs font-bold text-[#25D366] transition-colors flex items-center gap-1.5 border border-[#25D366]/30"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t.footer.whatsapp}</span>
              </a>

              <a
                id="footer-directions-btn"
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors flex items-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-[#0B74C9]" />
                <span>{t.footer.directions}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <p>{t.footer.rights}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <Link
              to="/privacy"
              className="hover:text-white transition-colors"
            >
              {t.footer.privacyPolicy}
            </Link>
            <span className="text-slate-600">•</span>
            <Link
              to="/medical-disclaimer"
              className="hover:text-amber-400 transition-colors flex items-center gap-1 text-amber-300/80"
            >
              <ShieldAlert className="w-3 h-3" />
              <span>{t.footer.medicalDisclaimer}</span>
            </Link>
            <span className="text-slate-600">•</span>
            <Link
              to="/admin/login"
              className="hover:text-teal-400 transition-colors flex items-center gap-1 text-slate-400"
            >
              <span>Staff Login</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

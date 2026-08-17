import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ChevronRight, Home, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; path?: string }[];
  bgImage?: string;
  showActions?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  subtitle,
  breadcrumbs = [],
  bgImage,
  showActions = true
}) => {
  const { isRTL, t } = useLanguage();

  return (
    <div className="relative bg-[#171541] text-white overflow-hidden py-12 md:py-16 border-b border-blue-900/40">
      {/* Background with overlay */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-20 filter saturate-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171541] via-[#171541]/90 to-[#073F82]/80" />
        </div>
      )}

      {/* Decorative Grid & Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#159A8A_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#0B74C9]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#159A8A]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center flex-wrap gap-1.5 text-xs text-blue-200">
            <li className="flex items-center gap-1">
              <Link
                to="/"
                className="hover:text-teal-300 transition-colors flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{t.nav.home}</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${isRTL ? 'rotate-180' : ''}`} />
                {crumb.path ? (
                  <Link
                    to={crumb.path}
                    className="hover:text-teal-300 transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-teal-300 font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Content Container */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            {badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span>{badge}</span>
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h1>

            {subtitle && (
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {showActions && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-teal-300" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B74C9] to-[#159A8A] hover:opacity-95 text-white font-bold text-sm shadow-md transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.nav.bookAppointment}</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

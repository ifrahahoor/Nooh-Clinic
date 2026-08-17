import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { getClinicStatus } from '../utils/timeUtils';
import { ClinicLogo } from './ClinicLogo';
import { Phone, Calendar, Globe, Menu, X, Clock, MapPin, ChevronDown, Stethoscope } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const status = getClinicStatus(language);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click or route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/doctors', label: t.nav.doctors },
    { path: '/services', label: t.nav.services, hasDropdown: true },
    { path: '/hours', label: t.nav.hours },
    { path: '/reviews', label: t.nav.reviews },
    { path: '/location', label: t.nav.location },
    { path: '/faqs', label: t.nav.faqs },
    { path: '/blog', label: t.nav.healthWellness }
  ];

  return (
    <>
      {/* Top Notification / Micro-bar */}
      <div className="bg-[#171541] text-white text-xs py-1.5 px-4 border-b border-blue-900/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Clinic Address & Hours Preview */}
          <div className="flex items-center gap-4 text-slate-300">
            <Link
              to="/location"
              className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#159A8A]" />
              <span className="truncate max-w-[240px] sm:max-w-none">
                {isRTL ? CLINIC_INFO.address.fullUrdu : CLINIC_INFO.address.street + ', ' + CLINIC_INFO.address.city}
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-slate-700">
              <Clock className="w-3.5 h-3.5 text-[#0B74C9]" />
              <Link to="/hours" className="hover:text-blue-300 transition-colors">
                <span>{isRTL ? status.todayHoursText.ur : `Today: ${status.todayHoursText.en}`}</span>
              </Link>
            </div>
          </div>

          {/* Status badge + Language toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/hours"
              className="flex items-center gap-1.5 bg-slate-800/80 hover:bg-slate-700/80 transition-colors px-2.5 py-0.5 rounded-full border border-slate-700 text-[11px]"
            >
              <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className="font-medium text-slate-200">
                {status.isOpen ? t.nav.openNow : t.nav.closedNow}
              </span>
            </Link>

            <button
              id="lang-toggle-btn-top"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 transition-colors px-2.5 py-0.5 rounded text-white font-medium text-xs cursor-pointer"
              title="Toggle English / اردو"
            >
              <Globe className="w-3.5 h-3.5 text-teal-300" />
              <span>{language === 'en' ? 'اردو' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200/80'
            : 'bg-white py-3.5 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            id="nav-brand-btn"
            to="/"
            className="text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B74C9] rounded-lg p-0.5"
          >
            <ClinicLogo size="md" />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((item) => {
              if (item.hasDropdown) {
                const isServicesActive = location.pathname.startsWith('/services');
                return (
                  <div key={item.path} className="relative" ref={dropdownRef}>
                    <div className="flex items-center">
                      <NavLink
                        to="/services"
                        className={({ isActive }) =>
                          `px-2.5 py-1.5 rounded-l-lg text-sm font-semibold transition-all ${
                            isActive || isServicesActive
                              ? 'text-[#073F82] bg-blue-50 font-bold'
                              : 'text-slate-600 hover:text-[#073F82] hover:bg-slate-50'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                        className={`p-1.5 rounded-r-lg text-sm transition-all border-l border-slate-200/60 ${
                          isServicesActive ? 'text-[#073F82] bg-blue-50' : 'text-slate-500 hover:bg-slate-50'
                        }`}
                        aria-label="Toggle services menu"
                      >
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    {/* Services Dropdown */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                          <span>{t.nav.services}</span>
                          <Link
                            to="/services"
                            className="text-[#0B74C9] hover:underline font-semibold text-[11px]"
                            onClick={() => setServicesDropdownOpen(false)}
                          >
                            {isRTL ? 'تمام خدمات' : 'View All'}
                          </Link>
                        </div>
                        <div className="py-1 space-y-0.5">
                          {CLINIC_SERVICES.map((srv) => (
                            <Link
                              key={srv.slug}
                              to={`/services/${srv.slug}`}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#073F82] transition-colors"
                            >
                              <Stethoscope className="w-3.5 h-3.5 text-[#0B74C9] shrink-0" />
                              <span className="truncate">{srv.title[language]}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  id={`nav-link-${item.path.replace('/', '') || 'home'}`}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-[#073F82] bg-blue-50 font-bold'
                        : 'text-slate-600 hover:text-[#073F82] hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Quick Actions (Call & Appointment) */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              id="nav-call-btn"
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#073F82] bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0B74C9]" />
              <span className="hidden lg:inline">{CLINIC_INFO.phone}</span>
              <span className="lg:hidden">{t.footer.call}</span>
            </a>

            <Link
              id="nav-appointment-btn"
              to="/appointment"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] shadow-sm hover:shadow transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.nav.bookAppointment}</span>
            </Link>
          </div>

          {/* Mobile Menu & Language button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              id="nav-mobile-lang-btn"
              onClick={toggleLanguage}
              className="sm:hidden flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 px-2 py-1.5 rounded-lg text-xs font-semibold"
            >
              <Globe className="w-3.5 h-3.5 text-[#0B74C9]" />
              <span>{language === 'en' ? 'اردو' : 'EN'}</span>
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-[#073F82] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0B74C9]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <ClinicLogo size="sm" />
              <button
                id="close-mobile-menu-btn"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-1 flex-1 overflow-y-auto">
              <Link
                to="/hours"
                onClick={() => setMobileMenuOpen(false)}
                className="mb-3 p-3 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center justify-between text-xs block"
              >
                <span className="font-semibold text-slate-700">
                  {status.isOpen ? t.nav.openNow : t.nav.closedNow}
                </span>
                <span className="text-[#073F82] font-bold">{isRTL ? status.todayHoursText.ur : status.todayHoursText.en}</span>
              </Link>

              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  id={`mobile-nav-${item.path.replace('/', '') || 'home'}`}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#073F82] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2.5">
              <Link
                id="mobile-drawer-book-btn"
                to="/appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#073F82] to-[#0B74C9] shadow"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.nav.bookAppointment}</span>
              </Link>

              <a
                id="mobile-drawer-call-btn"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-[#073F82] bg-white border border-slate-300"
              >
                <Phone className="w-4 h-4 text-[#0B74C9]" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <div className="pt-2 flex justify-between items-center text-xs text-slate-500">
                <span>{t.hero.locationLabel}</span>
                <button
                  id="mobile-drawer-lang-toggle"
                  onClick={toggleLanguage}
                  className="font-bold text-[#0B74C9] underline"
                >
                  {language === 'en' ? 'اردو ورژن' : 'English Version'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

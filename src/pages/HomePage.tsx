import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { AboutClinic } from '../components/AboutClinic';
import { DoctorsSection } from '../components/DoctorsSection';
import { ServicesSection } from '../components/ServicesSection';
import { ClinicHours } from '../components/ClinicHours';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import { generateWhatsAppBookingUrl } from '../services/appointmentService';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const whatsappUrl = generateWhatsAppBookingUrl();

  const handleOpenAppointment = (doctor?: string, service?: string) => {
    let url = '/appointment';
    const params = new URLSearchParams();
    if (doctor) params.set('doctor', doctor);
    if (service) params.set('service', service);
    const queryString = params.toString();
    if (queryString) url += `?${queryString}`;
    navigate(url);
  };

  const handleNavigateToLocation = () => {
    navigate('/location');
  };

  const handleOpenWhatsApp = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Hero Section */}
      <Hero
        onOpenAppointment={() => handleOpenAppointment()}
        onNavigateToLocation={handleNavigateToLocation}
      />

      {/* Trust Badges Strip */}
      <TrustStrip />

      {/* About Summary Block */}
      <AboutClinic onOpenAppointment={() => handleOpenAppointment()} />

      {/* Featured Doctors */}
      <DoctorsSection onBookDoctor={(docName) => handleOpenAppointment(docName)} />

      {/* Timings Snapshot */}
      <ClinicHours onOpenAppointment={() => handleOpenAppointment()} />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Emergency Disclaimer */}
      <EmergencyDisclaimer />

      {/* Bottom Conversion CTA */}
      <CTASection
        onOpenAppointment={() => handleOpenAppointment()}
        onOpenWhatsApp={handleOpenWhatsApp}
      />
    </div>
  );
};

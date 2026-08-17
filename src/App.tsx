import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileActionBar } from './components/MobileActionBar';
import { ScrollToTop } from './components/ScrollToTop';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { HoursPage } from './pages/HoursPage';
import { LocationPage } from './pages/LocationPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FaqPage } from './pages/FaqPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';

// Admin Pages & Components
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { ProtectedAdminRoute } from './components/admin/ProtectedAdminRoute';

export function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased selection:bg-[#0B74C9] selection:text-white ${
      isAdminRoute ? 'bg-[#0B0F19] text-slate-100' : 'bg-[#F5F8FC] text-[#172033]'
    }`}>
      <ScrollToTop />
      
      {/* Top Navbar (Public Pages Only) */}
      {!isAdminRoute && <Navbar />}

      {/* Main Page Routing */}
      <main className="flex-1">
        <Routes>
          {/* Public Patient Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/hours" element={<HoursPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/medical-disclaimer" element={<DisclaimerPage />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global Footer (Public Pages Only) */}
      {!isAdminRoute && <Footer />}

      {/* Floating WhatsApp Quick Action (Public Pages Only) */}
      {!isAdminRoute && <FloatingWhatsApp />}

      {/* Sticky Mobile Bottom Bar (Public Pages Only) */}
      {!isAdminRoute && <MobileActionBar />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AdminAuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AdminAuthProvider>
    </LanguageProvider>
  );
}


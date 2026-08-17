import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO, DOCTORS, CLINIC_SERVICES, OPENING_HOURS } from '../data/clinicData';
import { IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { EmergencyDisclaimer } from '../components/EmergencyDisclaimer';
import { submitAppointmentRequest, generateWhatsAppBookingUrl } from '../services/appointmentService';
import { AppointmentFormData, AppointmentSubmissionResult } from '../types';
import {
  Calendar,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  User,
  Mail,
  FileText,
  AlertCircle,
  Sparkles,
  Send,
  RotateCcw,
  ShieldCheck,
  MapPin,
  HelpCircle
} from 'lucide-react';

export const AppointmentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { language, t, isRTL } = useLanguage();

  const doctorParam = searchParams.get('doctor') || '';
  const serviceParam = searchParams.get('service') || '';

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    preferredDoctor: doctorParam,
    appointmentType: serviceParam || 'general-opd',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: 'Evening (5:00 PM - 8:00 PM)',
    reasonForVisit: '',
    patientType: 'new'
  });

  useEffect(() => {
    if (doctorParam) {
      setFormData((prev) => ({ ...prev, preferredDoctor: doctorParam }));
    }
    if (serviceParam) {
      setFormData((prev) => ({ ...prev, appointmentType: serviceParam }));
    }
  }, [doctorParam, serviceParam]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<AppointmentSubmissionResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim()) {
      setErrorMessage(isRTL ? 'برائے مہربانی اپنا نام درج کریں۔' : 'Please enter your full name.');
      return;
    }
    if (!formData.phoneNumber.trim() || formData.phoneNumber.length < 10) {
      setErrorMessage(isRTL ? 'برائے مہربانی درست فون نمبر درج کریں۔' : 'Please enter a valid phone number (e.g. 0320-6455077).');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitAppointmentRequest(formData);
      setSubmissionResult(res);
    } catch {
      setErrorMessage(isRTL ? 'درخواست بھیجنے میں مسئلہ پیش آیا۔ براہِ کرم فون کریں۔' : 'Failed to send request. Please call our clinic directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: '',
      preferredDoctor: '',
      appointmentType: 'general-opd',
      preferredDate: new Date().toISOString().split('T')[0],
      preferredTime: 'Evening (5:00 PM - 8:00 PM)',
      reasonForVisit: '',
      patientType: 'new'
    });
  };

  const directWhatsAppUrl = generateWhatsAppBookingUrl(formData);

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      {/* Page Header */}
      <PageHeader
        badge={isRTL ? 'آن لائن بکنگ' : 'Appointment Booking'}
        title={t.appointment.heading}
        subtitle={t.appointment.subheading}
        breadcrumbs={[{ label: t.nav.bookAppointment }]}
        bgImage={IMAGES.appointmentHero}
      />

      {/* Main Form Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Info & Guidelines Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* WhatsApp Instant Booking Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#171541] to-[#073F82] text-white shadow-xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/30 flex items-center justify-center text-[#25D366]">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-white">
                      {isRTL ? 'واٹس ایپ کے ذریعے فوری بکنگ' : 'Fast WhatsApp Booking'}
                    </h3>
                    <p className="text-xs text-teal-300">
                      {isRTL ? 'فوری تصدیق کے لیے میسج کریں' : 'Instant response & time confirmation'}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                  {isRTL
                    ? 'اگر آپ فوری وقت طے کرنا چاہتے ہیں تو ہمارے آفیشل واٹس ایپ نمبر پر ایک کلک سے رابطہ کریں۔'
                    : 'Skip the form and chat directly with clinic reception on WhatsApp for fastest confirmation.'}
                </p>

                <a
                  id="appointment-whatsapp-fast-btn"
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold text-sm shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.appointment.whatsappBookingBtn}</span>
                </a>
              </div>

              {/* Direct Phone Call Notice */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B74C9] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#171541]">
                      {isRTL ? 'براہِ راست فون پر رابطہ' : 'Direct Reception Phone'}
                    </h4>
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="text-base font-extrabold text-[#0B74C9] hover:underline"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  {isRTL
                    ? 'کلینک کے اوقات میں ہمارے نمائندے آپ کی رہنمائی کے لیے دستیاب ہیں۔'
                    : 'Available during scheduled clinic hours for immediate queries & queue updates.'}
                </p>
              </div>

              {/* Clinic Timings Summary */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <Clock className="w-4 h-4 text-[#0B74C9]" />
                  <span>{isRTL ? 'کلینک کے اوقات' : 'Clinic Hours Reference'}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="font-semibold text-slate-700">Mon:</span>
                    <span className="text-slate-600">4:00 PM – 11:30 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="font-semibold text-slate-700">Tue – Sat:</span>
                    <span className="text-slate-600">4:00 PM – 12:00 AM</span>
                  </div>
                  <div className="flex justify-between py-1.5 bg-blue-50/60 px-2 rounded-lg text-[#073F82] font-semibold">
                    <span>Sunday (Morning & Evening):</span>
                    <span>10:00 AM – 11:30 PM</span>
                  </div>
                </div>

                <Link
                  to="/hours"
                  className="text-xs font-bold text-[#0B74C9] hover:underline block text-center"
                >
                  {isRTL ? 'مکمل اوقاتِ کار دیکھیں' : 'View Full Schedule & Timings →'}
                </Link>
              </div>

              {/* What to Bring */}
              <div className="p-6 rounded-3xl bg-teal-50/60 border border-teal-200/80 space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#159A8A]">
                  {isRTL ? 'وزٹ کے وقت کیا ساتھ لائیں؟' : 'What to Bring to Your Visit'}
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#159A8A] shrink-0 mt-0.5" />
                    <span>{isRTL ? 'پچھلے نسخے اور میڈیکل ریکارڈز (اگر موجود ہوں)' : 'Previous prescriptions and lab test reports (if any)'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#159A8A] shrink-0 mt-0.5" />
                    <span>{isRTL ? 'بچوں کا ویکسینیشن کارڈ (بچوں کے چیک اپ کے لیے)' : "Child's immunization card (for pediatric checkups)"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#159A8A] shrink-0 mt-0.5" />
                    <span>{isRTL ? 'استعمال کی جانے والی روزمرہ ادویات کی تفصیل' : 'List of current regular medications (for BP/Diabetes)'}</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Right Interactive Form Column (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
                
                {submissionResult ? (
                  /* Success State */
                  <div className="space-y-6 text-center py-8">
                    <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-[#171541]">
                        {t.appointment.successHeading}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
                        {t.appointment.successMessage}
                      </p>
                    </div>

                    {/* Reference Card */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 max-w-md mx-auto space-y-1">
                      <div className="text-slate-400 font-bold uppercase tracking-wider">
                        {t.appointment.refNumber}
                      </div>
                      <div className="font-mono font-extrabold text-base text-[#073F82]">
                        {submissionResult.referenceId}
                      </div>
                    </div>

                    {/* Actions after success */}
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-slate-900 font-extrabold text-xs sm:text-sm shadow"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{t.appointment.openWhatsAppAction}</span>
                      </a>

                      <button
                        onClick={handleReset}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{t.appointment.bookAnother}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Booking Form */
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="text-xl font-bold text-[#171541]">
                        {isRTL ? 'آن لائن اپائنٹمنٹ فارم' : 'Request Consultation Form'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        {isRTL
                          ? 'تفصیلات درج کریں تاکہ کلینک کا عملہ آپ کے لیے مناسب وقت منتخب کر سکے۔'
                          : 'Fill in your details below and our clinic staff will contact you to confirm.'}
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Patient Type */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        {t.appointment.patientType}
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <label className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer text-xs font-semibold transition-all ${
                          formData.patientType === 'new'
                            ? 'bg-blue-50 border-[#0B74C9] text-[#073F82]'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}>
                          <input
                            type="radio"
                            name="patientType"
                            value="new"
                            checked={formData.patientType === 'new'}
                            onChange={handleInputChange}
                            className="text-[#0B74C9] focus:ring-[#0B74C9]"
                          />
                          <span>{t.appointment.newPatient}</span>
                        </label>

                        <label className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer text-xs font-semibold transition-all ${
                          formData.patientType === 'existing'
                            ? 'bg-blue-50 border-[#0B74C9] text-[#073F82]'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}>
                          <input
                            type="radio"
                            name="patientType"
                            value="existing"
                            checked={formData.patientType === 'existing'}
                            onChange={handleInputChange}
                            className="text-[#0B74C9] focus:ring-[#0B74C9]"
                          />
                          <span>{t.appointment.existingPatient}</span>
                        </label>
                      </div>
                    </div>

                    {/* Personal Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="fullName" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.fullName} <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                          <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. Ali Ahmed"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none"
                          />
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label htmlFor="phoneNumber" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.phoneNumber} <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                          <input
                            id="phoneNumber"
                            type="tel"
                            name="phoneNumber"
                            required
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="0320-XXXXXXX"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 block">
                        {t.appointment.email}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none"
                        />
                      </div>
                    </div>

                    {/* Doctor & Service Selection */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Preferred Doctor */}
                      <div className="space-y-1.5">
                        <label htmlFor="preferredDoctor" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.preferredDoctor}
                        </label>
                        <select
                          id="preferredDoctor"
                          name="preferredDoctor"
                          value={formData.preferredDoctor}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none bg-white"
                        >
                          <option value="">{t.appointment.doctorNoPref}</option>
                          {DOCTORS.map((d) => (
                            <option key={d.id} value={d.name.en}>
                              {d.name[language]} ({d.qualifications})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Service / Appointment Type */}
                      <div className="space-y-1.5">
                        <label htmlFor="appointmentType" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.appointmentType}
                        </label>
                        <select
                          id="appointmentType"
                          name="appointmentType"
                          value={formData.appointmentType}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none bg-white"
                        >
                          {CLINIC_SERVICES.map((srv) => (
                            <option key={srv.id} value={srv.slug}>
                              {srv.title[language]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Preferred Date */}
                      <div className="space-y-1.5">
                        <label htmlFor="preferredDate" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.preferredDate}
                        </label>
                        <div className="relative">
                          <input
                            id="preferredDate"
                            type="date"
                            name="preferredDate"
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.preferredDate}
                            onChange={handleInputChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none bg-white"
                          />
                        </div>
                      </div>

                      {/* Preferred Time Slot */}
                      <div className="space-y-1.5">
                        <label htmlFor="preferredTime" className="text-xs font-bold text-slate-700 block">
                          {t.appointment.preferredTime}
                        </label>
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none bg-white"
                        >
                          <option value="Evening (4:00 PM - 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
                          <option value="Night (7:00 PM - 10:00 PM)">Night (7:00 PM – 10:00 PM)</option>
                          <option value="Late Night (10:00 PM - 12:00 AM)">Late Night (10:00 PM – 12:00 AM)</option>
                          <option value="Sunday Morning (10:00 AM - 2:00 PM)">Sunday Morning (10:00 AM – 2:00 PM)</option>
                        </select>
                      </div>
                    </div>

                    {/* Reason For Visit */}
                    <div className="space-y-1.5">
                      <label htmlFor="reasonForVisit" className="text-xs font-bold text-slate-700 block">
                        {t.appointment.reason}
                      </label>
                      <textarea
                        id="reasonForVisit"
                        name="reasonForVisit"
                        rows={3}
                        value={formData.reasonForVisit}
                        onChange={handleInputChange}
                        placeholder={t.appointment.reasonPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B74C9] focus:ring-2 focus:ring-[#0B74C9]/20 outline-none resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="submit-appointment-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#073F82] to-[#0B74C9] hover:from-[#171541] hover:to-[#073F82] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-blue-900/20 hover:shadow-xl transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>{t.appointment.submitting}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>{t.appointment.submitBtn}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Emergency notice */}
      <EmergencyDisclaimer />
    </div>
  );
};

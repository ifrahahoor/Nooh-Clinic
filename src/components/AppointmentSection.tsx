import React, { useState } from 'react';
import { AppointmentFormData, AppointmentSubmissionResult } from '../types';
import { CLINIC_INFO, DOCTORS, CLINIC_SERVICES, OPENING_HOURS } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { submitAppointmentRequest, generateWhatsAppBookingUrl } from '../services/appointmentService';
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
  RotateCcw
} from 'lucide-react';

interface AppointmentSectionProps {
  preselectedDoctor?: string;
  preselectedService?: string;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedDoctor = '',
  preselectedService = ''
}) => {
  const { language, t, isRTL } = useLanguage();

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    preferredDoctor: preselectedDoctor || '',
    appointmentType: preselectedService || 'general-opd',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: 'Evening (5:00 PM - 8:00 PM)',
    reasonForVisit: '',
    patientType: 'new'
  });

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
    <section id="appointment" className="py-16 sm:py-20 bg-[#F5F8FC] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#073F82] border border-blue-200 shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-[#159A8A]" />
            <span>{t.appointment.sectionTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171541] tracking-tight">
            {t.appointment.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.appointment.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Appointment Form */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200">
            
            {submissionResult ? (
              /* Success State: Appointment Request Received */
              <div className="text-center py-8 px-4 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-[#2B8A3E] rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#073F82] border border-blue-200">
                    {t.appointment.refNumber}: <strong className="font-mono">{submissionResult.referenceId}</strong>
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#171541]">
                    {t.appointment.successHeading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    {t.appointment.successMessage}
                  </p>
                </div>

                {/* Submitted Snapshot details */}
                <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs sm:text-sm space-y-2">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{t.appointment.fullName}:</span>
                    <strong className="text-slate-800">{formData.fullName}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{t.appointment.phoneNumber}:</span>
                    <strong className="text-slate-800">{formData.phoneNumber}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{t.appointment.preferredDate}:</span>
                    <strong className="text-slate-800">{formData.preferredDate} ({formData.preferredTime})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t.appointment.preferredDoctor}:</span>
                    <strong className="text-slate-800">
                      {formData.preferredDoctor ? formData.preferredDoctor : t.appointment.doctorNoPref}
                    </strong>
                  </div>
                </div>

                {/* Fast track WhatsApp action */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    id="whatsapp-confirm-action-btn"
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.appointment.openWhatsAppAction}</span>
                  </a>

                  <button
                    id="book-another-appointment-btn"
                    onClick={handleReset}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.appointment.bookAnother}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Active Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Patient Type Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    {t.appointment.patientType} *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      id="patient-type-new"
                      onClick={() => setFormData((prev) => ({ ...prev, patientType: 'new' }))}
                      className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        formData.patientType === 'new'
                          ? 'bg-blue-50 text-[#073F82] border-[#0B74C9]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.appointment.newPatient}
                    </button>
                    <button
                      type="button"
                      id="patient-type-existing"
                      onClick={() => setFormData((prev) => ({ ...prev, patientType: 'existing' }))}
                      className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        formData.patientType === 'existing'
                          ? 'bg-blue-50 text-[#073F82] border-[#0B74C9]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t.appointment.existingPatient}
                    </button>
                  </div>
                </div>

                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.fullName} *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        placeholder={isRTL ? 'مثلاً: احمد علی' : 'e.g. Muhammad Ali'}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phoneNumber" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.phoneNumber} *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="0320-XXXXXXX"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Doctor & Service Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="preferredDoctor" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.preferredDoctor}
                    </label>
                    <select
                      id="preferredDoctor"
                      name="preferredDoctor"
                      value={formData.preferredDoctor}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800 bg-white"
                    >
                      <option value="">{t.appointment.doctorNoPref}</option>
                      {DOCTORS.map((doc) => (
                        <option key={doc.id} value={doc.name.en}>
                          {doc.name[language]} ({doc.specialty[language]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appointmentType" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.appointmentType} *
                    </label>
                    <select
                      id="appointmentType"
                      name="appointmentType"
                      value={formData.appointmentType}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800 bg-white"
                    >
                      {CLINIC_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.slug}>
                          {srv.title[language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time Slot Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="preferredDate" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.preferredDate} *
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800 bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="preferredTime" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      {t.appointment.preferredTime}
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800 bg-white"
                    >
                      <option value="Evening (4:30 PM – 7:00 PM)">{isRTL ? 'شام 4:30 تا 7:00' : 'Evening (4:30 PM – 7:00 PM)'}</option>
                      <option value="Night (7:00 PM – 10:00 PM)">{isRTL ? 'رات 7:00 تا 10:00' : 'Night (7:00 PM – 10:00 PM)'}</option>
                      <option value="Late Night (10:00 PM – 12:00 AM)">{isRTL ? 'دیر رات 10:00 تا 12:00' : 'Late Night (10:00 PM – 12:00 AM)'}</option>
                      <option value="Sunday Morning (10:30 AM – 2:00 PM)">{isRTL ? 'اتوار صبح 10:30 تا 2:00' : 'Sunday Morning (10:30 AM – 2:00 PM)'}</option>
                      <option value="Sunday Evening (5:00 PM – 11:00 PM)">{isRTL ? 'اتوار شام 5:00 تا 11:00' : 'Sunday Evening (5:00 PM – 11:00 PM)'}</option>
                    </select>
                  </div>
                </div>

                {/* Reason for Visit */}
                <div className="space-y-1.5">
                  <label htmlFor="reasonForVisit" className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    {t.appointment.reason}
                  </label>
                  <textarea
                    id="reasonForVisit"
                    name="reasonForVisit"
                    rows={2}
                    value={formData.reasonForVisit}
                    onChange={handleInputChange}
                    placeholder={t.appointment.reasonPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B74C9] text-sm text-slate-800"
                  ></textarea>
                </div>

                {/* Submission CTA Buttons */}
                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    id="submit-appointment-btn"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#073F82] via-[#0B74C9] to-[#159A8A] hover:brightness-110 shadow-md transition-all cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span>{t.appointment.submitting}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.appointment.submitBtn}</span>
                      </>
                    )}
                  </button>

                  {/* Alternative Instant WhatsApp Link */}
                  <a
                    id="appointment-direct-whatsapp-btn"
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#073F82] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>{t.appointment.whatsappBookingBtn}</span>
                  </a>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Quick Call Alternative & Opening Schedule Summary */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Phone Call Card */}
            <div className="bg-gradient-to-br from-[#171541] to-[#073F82] text-white rounded-3xl p-6 shadow-md space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-teal-300">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                  {isRTL ? 'فوری رابطہ' : 'Direct Assistance'}
                </span>
                <h4 className="text-lg font-bold text-white leading-snug">
                  {t.appointment.orCallDirectly}
                </h4>
              </div>
              <a
                id="appointment-side-call-btn"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-extrabold text-lg text-[#171541] bg-white hover:bg-teal-50 transition-colors shadow"
              >
                <Phone className="w-5 h-5 text-[#0B74C9]" />
                <span>{CLINIC_INFO.phone}</span>
              </a>
              <p className="text-xs text-blue-200 leading-relaxed">
                {isRTL
                  ? 'کلینک اوقات کے دوران براہِ راست کال کر کے اپنی باری کی تصدیق کریں۔'
                  : 'Call our clinic reception during opening hours for fast confirmation.'}
              </p>
            </div>

            {/* Quick Hours Card */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Clock className="w-4 h-4 text-[#0B74C9]" />
                <span>{t.hours.sectionTitle}</span>
              </div>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold">Mon – Sat:</span>
                  <span>4:00 PM – 12:00 AM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold">Sunday:</span>
                  <span>10:00 AM – 11:30 PM</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-[11px] text-[#073F82]">
                <strong className="block mb-0.5">Location:</strong>
                <span>{CLINIC_INFO.address.full}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

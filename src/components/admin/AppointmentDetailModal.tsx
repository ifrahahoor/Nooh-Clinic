import React, { useState } from 'react';
import { SupabaseAppointment } from '../../types';
import { updateAppointmentStatus } from '../../services/adminAppointmentService';
import { CLINIC_INFO } from '../../data/clinicData';
import {
  X,
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  Stethoscope,
  Activity,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface AppointmentDetailModalProps {
  appointment: SupabaseAppointment | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdated: (updatedAppt: SupabaseAppointment) => void;
}

export const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({
  appointment,
  isOpen,
  onClose,
  onStatusUpdated
}) => {
  if (!isOpen || !appointment) return null;

  const [currentStatus, setCurrentStatus] = useState<string>(appointment.status || 'REQUEST_RECEIVED');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [updateMessage, setUpdateMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleStatusChange = async (newStatus: string) => {
    if (newStatus === currentStatus) return;
    setUpdatingStatus(true);
    setUpdateMessage(null);

    const res = await updateAppointmentStatus(
      { id: appointment.id, referenceId: appointment.reference_id },
      newStatus
    );

    setUpdatingStatus(false);

    if (res.success) {
      setCurrentStatus(newStatus);
      const updated = { ...appointment, status: newStatus };
      onStatusUpdated(updated);
      setUpdateMessage({ text: `Status successfully updated to ${newStatus.replace('_', ' ')}`, type: 'success' });
      setTimeout(() => setUpdateMessage(null), 4000);
    } else {
      setUpdateMessage({ text: res.error || 'Failed to update status in Supabase.', type: 'error' });
    }
  };

  // Generate a formatted confirmation WhatsApp message
  const handleSendWhatsAppConfirmation = () => {
    const cleanPhone = appointment.phone_number.replace(/[^0-9]/g, '');
    let formattedPhone = cleanPhone;
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '92' + formattedPhone.slice(1);
    } else if (!formattedPhone.startsWith('92') && formattedPhone.length === 10) {
      formattedPhone = '92' + formattedPhone;
    }

    const message = `Assalam-o-Alaikum ${appointment.full_name},\nThis is from *${CLINIC_INFO.name}* (Hunza Block, Allama Iqbal Town, Lahore).\n\nRegarding your appointment request (*${appointment.reference_id}*):\n• *Doctor:* ${appointment.preferred_doctor}\n• *Service:* ${appointment.appointment_type}\n• *Date:* ${appointment.preferred_date}\n• *Time:* ${appointment.preferred_time}\n• *Status:* ${currentStatus === 'CONFIRMED' ? 'Confirmed' : 'Received & Under Review'}\n\nClinic Phone: ${CLINIC_INFO.phone}\nClinic Address: ${CLINIC_INFO.address.full}\n\nWe look forward to assisting you. Thank you!`;

    const url = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getStatusBadge = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'COMPLETED':
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      case 'CANCELLED':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'PENDING':
      case 'REQUEST_RECEIVED':
      default:
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div 
        className="relative bg-[#151D30] border border-white/15 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden text-slate-100 animate-fadeIn my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#101726]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Appointment Details</h3>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white/10 text-teal-300 border border-white/10">
                  {appointment.reference_id}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Submitted on {new Date(appointment.created_at || Date.now()).toLocaleString('en-US', {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Status Banner & Changer */}
          <div className="p-4 rounded-xl bg-[#0E1524] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Current Status:</span>
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border uppercase tracking-wider ${getStatusBadge(currentStatus)}`}>
                  {currentStatus.replace('_', ' ')}
                </span>
              </div>
              {updatingStatus && (
                <div className="flex items-center gap-1.5 text-xs text-teal-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Updating in Supabase...</span>
                </div>
              )}
            </div>

            {updateMessage && (
              <div className={`p-2.5 rounded-lg text-xs flex items-center gap-2 ${
                updateMessage.type === 'success' 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                {updateMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{updateMessage.text}</span>
              </div>
            )}

            {/* Quick Status Buttons */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Update Status:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange('REQUEST_RECEIVED')}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-center ${
                    currentStatus === 'REQUEST_RECEIVED' || currentStatus === 'PENDING'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Pending
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange('CONFIRMED')}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-center ${
                    currentStatus === 'CONFIRMED'
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Confirmed
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange('COMPLETED')}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-center ${
                    currentStatus === 'COMPLETED'
                      ? 'bg-blue-500/25 border-blue-400 text-blue-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Completed
                </button>
                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => handleStatusChange('CANCELLED')}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all text-center ${
                    currentStatus === 'CANCELLED'
                      ? 'bg-rose-500/25 border-rose-400 text-rose-300'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Cancelled
                </button>
              </div>
            </div>
          </div>

          {/* Section 1: Patient Information */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>Patient Information</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0E1524] p-4 rounded-xl border border-white/10 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Full Name</span>
                <span className="font-bold text-white text-sm mt-0.5 block">{appointment.full_name}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Patient Type</span>
                <span className="font-semibold text-slate-200 mt-0.5 block capitalize">
                  {appointment.patient_type === 'new' ? 'New Patient' : 'Existing / Follow-up'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Phone Number</span>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href={`tel:${appointment.phone_number}`}
                    className="font-bold text-teal-300 hover:underline flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{appointment.phone_number}</span>
                  </a>
                </div>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Email Address</span>
                <span className="font-medium text-slate-200 mt-0.5 block">
                  {appointment.email || 'Not provided'}
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Appointment Schedule & Clinical Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Appointment & Doctor Details</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0E1524] p-4 rounded-xl border border-white/10 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Preferred Doctor</span>
                <span className="font-bold text-white mt-0.5 block">{appointment.preferred_doctor}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Service / Category</span>
                <span className="font-semibold text-slate-200 mt-0.5 block">{appointment.appointment_type}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Requested Date</span>
                <div className="flex items-center gap-1.5 font-bold text-white mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-teal-400" />
                  <span>{appointment.preferred_date || 'Earliest Available'}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Preferred Time Slot</span>
                <div className="flex items-center gap-1.5 font-bold text-white mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  <span>{appointment.preferred_time || 'Evening'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Reason for Visit / Notes */}
          {appointment.reason_for_visit && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>Patient's Reason for Visit / Symptoms</span>
              </h4>
              <div className="p-3.5 rounded-xl bg-[#0E1524] border border-white/10 text-xs text-slate-200 leading-relaxed">
                {appointment.reason_for_visit}
              </div>
            </div>
          )}

          {/* Direct WhatsApp Patient Communication */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4" />
                Patient WhatsApp Follow-up
              </span>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Open WhatsApp with a pre-filled confirmation message for {appointment.full_name}.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSendWhatsAppConfirmation}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-900/30 transition-all shrink-0 active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Message Patient</span>
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#101726] flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Database Record ID: <span className="font-mono text-slate-300">{appointment.id ?? appointment.reference_id}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

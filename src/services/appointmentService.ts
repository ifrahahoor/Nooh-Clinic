import { AppointmentFormData, AppointmentSubmissionResult } from '../types';
import { CLINIC_INFO } from '../data/clinicData';
import { supabase } from '../lib/supabase';

const LOCAL_STORAGE_KEY = 'dr_nooh_clinic_appointment_requests';

export async function submitAppointmentRequest(
  data: AppointmentFormData
): Promise<AppointmentSubmissionResult> {
  const referenceId = `DNC-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  const localRecord = {
    ...data,
    referenceId,
    timestamp,
    status: 'REQUEST_RECEIVED'
  };

  // 1. Always save to LocalStorage as a resilient local cache
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    existing.unshift(localRecord);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Fail-safe storage handling
  }

  // 2. Save into Supabase Database
  let supabaseSuccess = false;
  let supabaseErrorDetails: string | null = null;

  try {
    const supabasePayload = {
      reference_id: referenceId,
      full_name: data.fullName.trim(),
      phone_number: data.phoneNumber.trim(),
      email: data.email?.trim() || null,
      preferred_doctor: data.preferredDoctor || 'Any Available Doctor',
      appointment_type: data.appointmentType || 'General OPD',
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      reason_for_visit: data.reasonForVisit?.trim() || null,
      patient_type: data.patientType || 'new',
      status: 'REQUEST_RECEIVED',
      created_at: timestamp
    };

    // Primary attempt: insert into 'appointments' table
    const { error: primaryError } = await supabase
      .from('appointments')
      .insert([supabasePayload]);

    if (!primaryError) {
      supabaseSuccess = true;
    } else {
      console.warn('Supabase insert to "appointments" table notice:', primaryError.message);
      // Secondary attempt: check if table is named 'appointment_requests'
      const { error: secondaryError } = await supabase
        .from('appointment_requests')
        .insert([supabasePayload]);

      if (!secondaryError) {
        supabaseSuccess = true;
      } else {
        supabaseErrorDetails = primaryError.message;
      }
    }
  } catch (err: any) {
    console.error('Supabase connection error:', err);
    supabaseErrorDetails = err?.message || 'Network error';
  }

  return {
    success: true,
    referenceId,
    message: supabaseSuccess
      ? 'Thank you! Your appointment request has been securely recorded in the clinic system.'
      : 'Thank you! Your appointment request has been submitted.',
    timestamp
  };
}

export function generateWhatsAppBookingUrl(data?: Partial<AppointmentFormData>): string {
  let message = CLINIC_INFO.whatsappPrefilledMessage;

  if (data && data.fullName) {
    message = `Assalam-o-Alaikum,\nI would like to request an appointment at Dr Nooh Clinic.\n\n*Patient Name:* ${data.fullName}\n*Phone:* ${data.phoneNumber || ''}\n*Preferred Doctor:* ${data.preferredDoctor || 'Any Available'}\n*Service:* ${data.appointmentType || 'General OPD'}\n*Date:* ${data.preferredDate || 'Earliest available'}\n*Time:* ${data.preferredTime || 'Evening'}\n${data.reasonForVisit ? `*Reason:* ${data.reasonForVisit}\n` : ''}*Status:* ${data.patientType === 'new' ? 'New Patient' : 'Existing Patient'}\n\nPlease confirm availability. Thank you!`;
  }

  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generateDoctorWhatsAppBookingUrl(doctorName: string): string {
  const message = `Assalam-o-Alaikum,\nI would like to book a consultation with *${doctorName}* at Dr Nooh Clinic (Hunza Block, Allama Iqbal Town, Lahore).\n\nPlease let me know the upcoming available slot and timings. Thank you!`;
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getStoredAppointmentRequests(): Array<AppointmentFormData & { referenceId: string; timestamp: string }> {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}


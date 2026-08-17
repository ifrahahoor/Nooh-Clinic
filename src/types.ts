export type Language = 'en' | 'ur';

export interface Doctor {
  id: string;
  name: {
    en: string;
    ur: string;
  };
  title: {
    en: string;
    ur: string;
  };
  qualifications: string;
  specialty: {
    en: string;
    ur: string;
  };
  roles: {
    en: string[];
    ur: string[];
  };
  focusAreas: {
    en: string[];
    ur: string[];
  };
  bio: {
    en: string;
    ur: string;
  };
  timingNote: {
    en: string;
    ur: string;
  };
  gender: 'male' | 'female';
}

export interface ClinicService {
  id: string;
  slug: string;
  title: {
    en: string;
    ur: string;
  };
  shortDescription: {
    en: string;
    ur: string;
  };
  fullDescription: {
    en: string;
    ur: string;
  };
  whoBenefits: {
    en: string[];
    ur: string[];
  };
  whatItInvolves: {
    en: string[];
    ur: string[];
  };
  iconName: string;
  tag: {
    en: string;
    ur: string;
  };
}

export interface OpeningHourDay {
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  dayName: {
    en: string;
    ur: string;
  };
  hours: {
    en: string;
    ur: string;
  };
  openTime24: string; // e.g. "16:00"
  closeTime24: string; // e.g. "23:30" or "00:00"
  isSunday?: boolean;
}

export interface PatientReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  source: string;
  comment: {
    en: string;
    ur: string;
  };
}

export interface FAQItem {
  id: string;
  question: {
    en: string;
    ur: string;
  };
  answer: {
    en: string;
    ur: string;
  };
  category: 'timings' | 'services' | 'appointment' | 'general';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: {
    en: string;
    ur: string;
  };
  excerpt: {
    en: string;
    ur: string;
  };
  readTime: string;
  category: {
    en: string;
    ur: string;
  };
  content: {
    en: string[];
    ur: string[];
  };
}

export interface AppointmentFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  preferredDoctor: string;
  appointmentType: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  patientType: 'new' | 'existing';
}

export interface AppointmentSubmissionResult {
  success: boolean;
  referenceId: string;
  message: string;
  timestamp: string;
}

export type AppointmentStatus = 'REQUEST_RECEIVED' | 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface SupabaseAppointment {
  id?: number | string;
  reference_id: string;
  full_name: string;
  phone_number: string;
  email?: string | null;
  preferred_doctor: string;
  appointment_type: string;
  preferred_date: string;
  preferred_time: string;
  reason_for_visit?: string | null;
  patient_type: string;
  status: AppointmentStatus | string;
  created_at: string;
}

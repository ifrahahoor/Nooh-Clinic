import { supabase } from '../lib/supabase';
import { SupabaseAppointment } from '../types';

export interface FetchAppointmentsResult {
  data: SupabaseAppointment[];
  error: string | null;
}

export async function fetchAdminAppointments(): Promise<FetchAppointmentsResult> {
  try {
    // 1. Primary query on 'appointments' table
    const { data: primaryData, error: primaryError } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (!primaryError && primaryData) {
      return { data: primaryData as SupabaseAppointment[], error: null };
    }

    // 2. Secondary fallback if table was named 'appointment_requests'
    if (primaryError) {
      const { data: secondaryData, error: secondaryError } = await supabase
        .from('appointment_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (!secondaryError && secondaryData) {
        return { data: secondaryData as SupabaseAppointment[], error: null };
      }

      return { data: [], error: primaryError.message || secondaryError?.message || 'Failed to fetch appointments.' };
    }

    return { data: [], error: null };
  } catch (err: any) {
    console.error('Error fetching admin appointments from Supabase:', err);
    return { data: [], error: err?.message || 'Failed to connect to database.' };
  }
}

export async function updateAppointmentStatus(
  identifier: { id?: number | string; referenceId?: string },
  newStatus: string
): Promise<{ success: boolean; error?: string }> {
  try {
    let query = supabase.from('appointments').update({ status: newStatus });

    if (identifier.id !== undefined && identifier.id !== null) {
      query = query.eq('id', identifier.id);
    } else if (identifier.referenceId) {
      query = query.eq('reference_id', identifier.referenceId);
    } else {
      return { success: false, error: 'No identifier provided for update.' };
    }

    const { error: primaryError } = await query;

    if (!primaryError) {
      return { success: true };
    }

    // Fallback table check
    let fallbackQuery = supabase.from('appointment_requests').update({ status: newStatus });
    if (identifier.id !== undefined && identifier.id !== null) {
      fallbackQuery = fallbackQuery.eq('id', identifier.id);
    } else if (identifier.referenceId) {
      fallbackQuery = fallbackQuery.eq('reference_id', identifier.referenceId);
    }

    const { error: fallbackError } = await fallbackQuery;

    if (!fallbackError) {
      return { success: true };
    }

    return { success: false, error: primaryError.message || fallbackError?.message || 'Update failed.' };
  } catch (err: any) {
    console.error('Error updating appointment status in Supabase:', err);
    return { success: false, error: err?.message || 'Failed to update record in database.' };
  }
}

import { OPENING_HOURS } from '../data/clinicData';
import { Language } from '../types';

export interface ClinicCurrentStatus {
  isOpen: boolean;
  todayHoursText: {
    en: string;
    ur: string;
  };
  todayDayName: {
    en: string;
    ur: string;
  };
  statusLabel: {
    en: string;
    ur: string;
  };
  nextStatusNote: {
    en: string;
    ur: string;
  };
}

export function getClinicStatus(lang: Language = 'en'): ClinicCurrentStatus {
  // Use current date
  const now = new Date();
  const currentDayIndex = now.getDay(); // 0 = Sunday, 1 = Mon ...
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTimeVal = currentHours * 60 + currentMinutes;

  const todaySchedule = OPENING_HOURS.find(h => h.dayIndex === currentDayIndex) || OPENING_HOURS[0];

  let isOpen = false;

  if (currentDayIndex === 0) {
    // Sunday: 10:00 AM (600 mins) to 11:30 PM (1410 mins)
    const openMins = 10 * 60; // 600
    const closeMins = 23 * 60 + 30; // 1410
    if (currentTimeVal >= openMins && currentTimeVal <= closeMins) {
      isOpen = true;
    }
  } else if (currentDayIndex === 1) {
    // Monday: 4:00 PM (960 mins) to 11:30 PM (1410 mins)
    const openMins = 16 * 60;
    const closeMins = 23 * 60 + 30;
    if (currentTimeVal >= openMins && currentTimeVal <= closeMins) {
      isOpen = true;
    }
  } else {
    // Tue - Sat: 4:00 PM (960 mins) to 12:00 AM (1440 mins / midnight)
    const openMins = 16 * 60;
    const closeMins = 24 * 60;
    if (currentTimeVal >= openMins && currentTimeVal < closeMins) {
      isOpen = true;
    }
  }

  const todayHoursText = todaySchedule.hours;
  const todayDayName = todaySchedule.dayName;

  const statusLabel = {
    en: isOpen ? 'Open Today' : 'Closed Now',
    ur: isOpen ? 'کلینک کھلا ہے' : 'فی الوقت بند ہے'
  };

  const nextStatusNote = {
    en: isOpen
      ? `Open today until ${todaySchedule.hours.en.split('–')[1]?.trim() || 'closing'}`
      : `Opens at ${todaySchedule.hours.en.split('–')[0]?.trim() || '4:00 PM'}`,
    ur: isOpen
      ? `آج ${todaySchedule.hours.ur} تک کھلا ہے`
      : `اگلے اوقات: ${todaySchedule.hours.ur.split('تا')[0]?.trim() || 'شام 4:00'}`
  };

  return {
    isOpen,
    todayHoursText,
    todayDayName,
    statusLabel,
    nextStatusNote
  };
}

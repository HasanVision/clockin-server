// Time calculation utilities for @db.Time fields
export const TimeUtils = {
  // Calculate duration between two time objects in minutes
  calculateDuration: (startTime: Date, endTime: Date): number => {
    const startMinutes = startTime.getHours() * 60 + startTime.getMinutes();
    const endMinutes = endTime.getHours() * 60 + endTime.getMinutes();

    // Handle overnight shifts (end time is before start time)
    if (endMinutes < startMinutes) {
      return 24 * 60 - startMinutes + endMinutes;
    }

    return endMinutes - startMinutes;
  },

  // Create a time object from hours and minutes
  createTime: (hours: number, minutes: 0, seconds: 0): Date => {
    const time = new Date(0);
    time.setHours(hours, minutes, seconds, 0);
    return time;
  },

  // Format time object to string (HH:MM)
  formatTime: (time: Date): string => {
    return time.toTimeString().slice(0, 5);
  },

  // Add minutes to a time object
  addMinutes: (time: Date, minutesToAdd: number): Date => {
    const newTime = new Date(time.getTime());
    const totalMinutes =
      time.getHours() * 60 + time.getMinutes() + minutesToAdd;
    const hours = Math.floor(totalMinutes / 60) % 24;
    const minutes = totalMinutes % 60;
    newTime.setHours(hours, minutes, 0, 0);
    return newTime;
  },

  // Compare two time objects
  isBefore: (time1: Date, time2: Date): boolean => {
    return TimeUtils.calculateDuration(time1, time2) > 0;
  },

  // Check if time is between two other times (handles overnight)
  isBetween: (time: Date, start: Date, end: Date): boolean => {
    const timeMinutes = time.getHours() * 60 + time.getMinutes();
    const startMinutes = start.getHours() * 60 + start.getMinutes();
    const endMinutes = end.getHours() * 60 + end.getMinutes();

    if (endMinutes < startMinutes) {
      // Overnight range
      return timeMinutes >= startMinutes || timeMinutes <= endMinutes;
    }

    return timeMinutes >= startMinutes && timeMinutes <= endMinutes;
  },
};

// utils/time-formatter.util.ts
export function formatTimeForDisplay(isoTimeString: string): string {
  if (!isoTimeString) return '';

  try {
    const date = new Date(isoTimeString);

    // Check if it's a valid date
    if (isNaN(date.getTime())) {
      console.warn('Invalid time string:', isoTimeString);
      return '';
    }

    // Extract time in 12-hour format with AM/PM
    const hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();

    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12; // Convert 0 to 12, 13 to 1, etc.
    const displayMinutes = minutes.toString().padStart(2, '0');

    return `${displayHours}:${displayMinutes} ${ampm}`;
  } catch (error) {
    console.error('Error formatting time:', error);
    return '';
  }
}

// Alternative: 24-hour format
export function formatTime24Hour(isoTimeString: string): string {
  if (!isoTimeString) return '';

  try {
    const date = new Date(isoTimeString);
    if (isNaN(date.getTime())) return '';

    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');

    return `${hours}:${minutes}`;
  } catch (error) {
    console.error('Error formatting time:', error);
    return '';
  }
}

export const WEEKDAY_ORDER: { [key: string]: number } = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
  Sunday: 7,
};

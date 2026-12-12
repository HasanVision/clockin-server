export function getTodayString(): string {
  const today = new Date();
  // Format the date to ISO-8601 (YYYY-MM-DD)
  return today.toISOString().split('T')[0];
}

export function getTodayDateType(): Date {
  return new Date(); // returns a valid Date object
}

export function getEndOfYear(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), 11, 31); // Month is 0-indexed (11 = December)
}

export const getWeekdayName = (date: Date): string => {
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  return days[date.getDay()]; // Always returns a valid weekday string
};

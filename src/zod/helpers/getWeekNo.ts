export function getISOWeekNumber(date: Date): {
  weekNumber: number;
  year: number;
} {
  // Create a new Date object based on the input date
  const tempDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  // Get the day of the week (1 = Monday, 7 = Sunday)
  const dayNum = tempDate.getDay() || 7;

  // Adjust to the Thursday of the current week
  tempDate.setDate(tempDate.getDate() + 4 - dayNum);

  // Get the start of the year (January 1st)
  const yearStart = new Date(tempDate.getFullYear(), 0, 1);

  // Calculate the difference between tempDate and yearStart in milliseconds
  const dayOfYear = Math.floor(
    (tempDate.getTime() - yearStart.getTime()) / 86400000 + 1
  );

  const weekNumber = Math.ceil(dayOfYear / 7);

  return { weekNumber, year: tempDate.getFullYear() };
}

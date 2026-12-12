// import { normalizeToMidnight } from './dateNormalization';

// export function adjustForNonBusinessDay(
//   payDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date {
//   let adjustedDate = new Date(payDate);
//   let isBusinessDay = false;
//   let adjustmentCount = 0;
//   const maxAdjustments = 7;

//   const dayNames = [
//     'SUNDAY',
//     'MONDAY',
//     'TUESDAY',
//     'WEDNESDAY',
//     'THURSDAY',
//     'FRIDAY',
//     'SATURDAY',
//   ];

//   while (!isBusinessDay && adjustmentCount < maxAdjustments) {
//     const currentDayName = dayNames[adjustedDate.getDay()];
//     const currentDateString = normalizeToMidnight(adjustedDate).toISOString();

//     const isWeekend = weekendDays.includes(currentDayName);
//     const isHoliday = holidayDates.includes(currentDateString);
//     isBusinessDay = !isWeekend && !isHoliday;

//     if (!isBusinessDay) {
//       adjustedDate.setDate(adjustedDate.getDate() + 1);
//       adjustedDate = normalizeToMidnight(adjustedDate);
//       adjustmentCount++;
//     }
//   }

//   return adjustedDate;
// }

// export function validatePeriodContiguity(
//   periods: { startsOn: Date; endsOn: Date }[],
//   wageSystem: 'SALARY' | 'HOURLY' = 'HOURLY'
// ): void {
//   if (wageSystem === 'SALARY') {
//     return;
//   }

//   for (let i = 1; i < periods.length; i++) {
//     const current = periods[i];
//     const previous = periods[i - 1];

//     const expectedStart = normalizeToMidnight(new Date(previous.endsOn));

//     if (current.startsOn.getTime() !== expectedStart.getTime()) {
//       console.warn(`Gap detected between periods ${i} and ${i + 1}:`);
//       console.warn(`Previous ends: ${previous.endsOn.toISOString()}`);
//       console.warn(`Current starts: ${current.startsOn.toISOString()}`);
//       console.warn(`Expected start: ${expectedStart.toISOString()}`);
//     }
//   }
// }

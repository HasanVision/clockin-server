// // generateDefaultPayDates.ts

// import { PaySchedule, WageSystem } from '@prisma/client';
// import { getPrisma } from 'src/db/prisma.service';
// import { addDays, addWeeks, addMonths, setDate, lastDayOfMonth } from 'date-fns';
// import { toZonedTime } from 'date-fns-tz';

// interface DefaultPayDateInput {
//   employeeId: string;
//   payDataId: string;
//   paySchedule: PaySchedule;
//   branchWeekends: {
//     weekDay: { id: string; name: string };
//     isWeekend: boolean;
//   }[];
//   wageSystem: WageSystem;
//   branchId: string;
//   numberOfPeriods?: number;
//   startDate?: Date;
//   timezone?: string;
// }

// /**
//  * Generates a simple set of default pay dates without complex logic
//  * - No holiday checking
//  * - Yes weekend adjustments
//  * - No existing date checking
//  * - No conflict validation
//  */
// export async function generateDefaultPayDates({
//   employeeId,
//   payDataId,
//   paySchedule,
//   branchWeekends,
//   wageSystem,
//   branchId,
//   numberOfPeriods = 12,
//   startDate = new Date(),
//   timezone = 'UTC',
// }: DefaultPayDateInput) {
//   try {
//     const prisma = await getPrisma();

//     const zonedStartDate = toZonedTime(startDate, timezone);
//     const normalizedStart = new Date(zonedStartDate);
//     normalizedStart.setHours(0, 0, 0, 0);

//     // Extract weekend day names for adjustment
//     const weekendDayNames = branchWeekends
//       .filter((w) => w.isWeekend === true)
//       .map((w) => w.weekDay.name.toUpperCase());

//     const periods = [];
//     let currentStart = new Date(normalizedStart);

//     for (let i = 0; i < numberOfPeriods; i++) {
//       let periodEnd: Date;

//       // Calculate period end based on compensation cycle
//       switch (paySchedule.compensationCycle) {
//         case 'WEEKLY':
//           // Add 7 days for weekly
//           periodEnd = addDays(currentStart, 7);
//           break;

//         case 'BIWEEKLY':
//           // Add 14 days for bi-weekly
//           periodEnd = addDays(currentStart, 14);
//           break;

//         case 'MONTHLY':
//           // Add 1 month for monthly
//           periodEnd = addMonths(currentStart, 1);
//           break;

//         case 'CUSTOM':
//           // Handle custom patterns (e.g., "5,19" for 5th and 19th)
//           if (paySchedule.customPattern) {
//             const days = paySchedule.customPattern.split(',').map(Number);
//             const currentDate = currentStart;
//             const nextPaymentDay = days.find((day) => day > currentDate.getDate()) || days[0];

//             periodEnd = new Date(currentStart);
//             if (nextPaymentDay > currentDate.getDate()) {
//               periodEnd.setDate(nextPaymentDay);
//             } else {
//               periodEnd = addMonths(periodEnd, 1);
//               periodEnd.setDate(nextPaymentDay);
//             }
//           } else if (paySchedule.paymentDay) {
//             // Use payment day if no custom pattern
//             periodEnd = new Date(currentStart);
//             if (paySchedule.paymentDay === 30 || paySchedule.paymentDay === 31) {
//               periodEnd = lastDayOfMonth(periodEnd);
//             } else {
//               periodEnd.setDate(paySchedule.paymentDay);
//               if (periodEnd <= currentStart) {
//                 periodEnd = addMonths(periodEnd, 1);
//               }
//             }
//           } else {
//             // Default to 7 days
//             periodEnd = addDays(currentStart, 7);
//           }
//           break;

//         default:
//           periodEnd = addDays(currentStart, 7);
//       }

//       // Subtract 1 day to get the end of the period
//       periodEnd = addDays(periodEnd, -1);

//       // Adjust for weekends
//       periodEnd = adjustForWeekends(periodEnd, weekendDayNames);

//       // Ensure period end is not before period start
//       if (periodEnd < currentStart) {
//         periodEnd = new Date(currentStart);
//         periodEnd.setDate(periodEnd.getDate() + 6); // Default to 7 day period
//         periodEnd = adjustForWeekends(periodEnd, weekendDayNames);
//       }

//       periods.push({
//         startsOn: new Date(currentStart),
//         endsOn: new Date(periodEnd),
//       });

//       // Move to next period start (day after period end)
//       currentStart = addDays(periodEnd, 1);
//     }

//     // Create pay date records
//     const payDateData = periods.map((period) => ({
//       employeeId,
//       payDataId,
//       startsOn: period.startsOn,
//       endsOn: period.endsOn,

//       status: 'FUTURE' as const,
//     }));

//     // Insert in batches
//     const batchSize = 100;
//     let totalCreated = 0;

//     for (let i = 0; i < payDateData.length; i += batchSize) {
//       const batch = payDateData.slice(i, i + batchSize);
//       const result = await prisma.payDate.createMany({
//         data: batch,
//         skipDuplicates: true,
//       });
//       totalCreated += result.count;
//     }

//     return { count: totalCreated, periods };
//   } catch (error) {
//     console.error('❌ [generateDefaultPayDates] Error:', error);
//     throw new Error(
//       `Failed to generate default pay dates: ${
//         error instanceof Error ? error.message : 'Unknown error'
//       }`,
//     );
//   }
// }

// /**
//  * Adjust a date to the next non-weekend day if it falls on a weekend
//  */
// function adjustForWeekends(date: Date, weekendDays: string[]): Date {
//   const adjustedDate = new Date(date);
//   const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
//   let currentDayName = dayNames[adjustedDate.getDay()];

//   // If the date falls on a weekend, move to next day until we find a non-weekend
//   while (weekendDays.includes(currentDayName)) {
//     adjustedDate.setDate(adjustedDate.getDate() + 1);
//     currentDayName = dayNames[adjustedDate.getDay()];
//   }

//   return adjustedDate;
// }

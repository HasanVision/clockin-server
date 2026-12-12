// // generatePayDates.ts - Fixed version with proper employment end date handling

// import { PaySchedule, WageSystem } from '@prisma/client';
// import { getPrisma } from 'src/db/prisma.service';
// import { getEmployeeEmploymentTypeDates } from '../../utils/getEmployeEmploymentTypeDates';
// import { BranchHolidayUtil } from '../../../branch/Manager/holiday/holiday';
// import {
//   normalizeToMidnight,
//   normalizeToEndOfDay,
//   getEndOfPeriod,
//   getNextPeriodStart,
//   validatePeriodOverlap,
// } from './util/dateNormalization';
// import {
//   calculateSalaryPeriods,
//   generateSalaryPayDates,
//   PayPeriod,
// } from './util/salaryPayDates.util';
// import { calculateHourlyPeriods, generateHourlyPayDates } from './util/hourlyPayDates.util';

// // Default max years for permanent employees (no end date)
// const DEFAULT_MAX_YEARS = 5;

// export async function generatePayDates(
//   employeeId: string,
//   paySchedule: PaySchedule,
//   payDataId: string,
//   branchWeekends: {
//     weekDay: { id: string; name: string };
//     isWeekend: boolean;
//   }[],
//   wageSystem: WageSystem,
//   branchId: string,

//   // timezone: string,
//   maxYears: number = DEFAULT_MAX_YEARS,
// ) {
//   const startTime = Date.now();

//   try {
//     const prisma = await getPrisma();
//     const startDate = normalizeToMidnight(new Date());

//     const employeeEndDate = await getEmployeeEmploymentTypeDates(employeeId);

//     // Calculate max allowed date (current date + maxYears)
//     const maxAllowedDate = new Date(startDate);
//     maxAllowedDate.setFullYear(maxAllowedDate.getFullYear() + maxYears);
//     const maxAllowedEndDate = normalizeToEndOfDay(maxAllowedDate);

//     // Determine final end date - priority: employment end date (capped at maxYears) or maxYears
//     let endDate: Date;

//     if (employeeEndDate?.endBy) {
//       const employmentEnd = normalizeToEndOfDay(new Date(employeeEndDate.endBy));

//       if (employmentEnd > maxAllowedEndDate) {
//         const yearsUntilEnd =
//           (employmentEnd.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
//         console.warn(
//           `⚠️ [generatePayDates] Employment end date (${employmentEnd.toISOString()}) exceeds max allowed (${maxAllowedEndDate.toISOString()}). Capping at ${maxYears} years.`,
//           {
//             employmentEndYears: yearsUntilEnd.toFixed(1),
//             maxYears,
//           },
//         );
//         endDate = maxAllowedEndDate;
//       } else {
//         endDate = employmentEnd;
//       }
//     } else {
//       // No employment end date (permanent employee) - use max years
//       endDate = maxAllowedEndDate;
//     }

//     const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
//     const totalYears = totalDays / 365.25;

//     const branchHolidays = await BranchHolidayUtil.getBranchHolidays(branchId);

//     const existingPayDates = await prisma.payDate.findMany({
//       where: { employeeId },
//       orderBy: { endsOn: 'desc' },
//       take: 1,
//     });

//     let periodStartDate: Date;
//     const periodEndDate: Date = endDate;

//     if (existingPayDates.length > 0) {
//       const lastEndDate = existingPayDates[0].endsOn;

//       if (lastEndDate >= startDate) {
//         console.warn(
//           `⚠️ [generatePayDates] Last period end date (${lastEndDate.toISOString()}) is >= start date (${startDate.toISOString()}). Deleting unused pay dates...`,
//         );

//         await deleteUnusedPayDates(employeeId);

//         const remainingPayDates = await prisma.payDate.findMany({
//           where: { employeeId },
//           orderBy: { endsOn: 'desc' },
//           take: 1,
//         });

//         if (remainingPayDates.length > 0) {
//           periodStartDate = getNextPeriodStart(remainingPayDates[0].endsOn);
//         } else {
//           periodStartDate = startDate;
//         }
//       } else {
//         periodStartDate = getNextPeriodStart(lastEndDate);
//       }
//     } else {
//       console.warn(
//         `⚠️ [generatePayDates] No existing pay dates. Using start date: ${startDate.toISOString()}`,
//       );
//       periodStartDate = startDate;
//     }

//     if (periodStartDate > endDate) {
//       return { count: 0 };
//     }

//     const conflictingDates = await prisma.payDate.findFirst({
//       where: {
//         employeeId,
//         status: 'FUTURE',
//         OR: [{ startsOn: { lte: endDate }, endsOn: { gte: periodStartDate } }],
//       },
//     });

//     if (conflictingDates) {
//       console.error(`❌ [generatePayDates] Pay date conflict detected:`, {
//         conflictingPayDate: {
//           id: conflictingDates.id,
//           startsOn: conflictingDates.startsOn,
//           endsOn: conflictingDates.endsOn,
//           status: conflictingDates.status,
//         },
//       });
//       throw new Error('Pay date conflicts with existing periods');
//     }

//     // Extract weekend day names for easier checking
//     const weekendDayNames = branchWeekends
//       .filter((w) => w.isWeekend === true)
//       .map((w) => w.weekDay.name.toUpperCase());

//     const holidayDates = branchHolidays.branchAssociatedHolidays.map((h) =>
//       normalizeToMidnight(new Date(h.date)).toISOString(),
//     );

//     // Generate payment dates based on wage system
//     let payDates: Date[];
//     let periods: PayPeriod[];

//     try {
//       if (wageSystem === 'SALARY') {
//         payDates = generateSalaryPayDates(
//           paySchedule,
//           periodStartDate,
//           periodEndDate,
//           weekendDayNames,
//           holidayDates,
//         );

//         periods = calculateSalaryPeriods(payDates, periodStartDate, periodEndDate);
//       } else {
//         payDates = generateHourlyPayDates(
//           paySchedule,
//           periodStartDate,
//           periodEndDate,
//           weekendDayNames,
//           holidayDates,
//         );

//         periods = calculateHourlyPeriods(payDates, periodStartDate);
//       }

//       validatePeriodOverlap(periods);
//     } catch (error) {
//       console.error(`❌ [generatePayDates] Error generating pay dates:`, {
//         error: error,

//         wageSystem,
//         payScheduleId: paySchedule.id,
//         periodStartDate: periodStartDate.toISOString(),
//         periodEndDate: periodEndDate.toISOString(),
//       });
//       throw new Error(
//         `Failed to generate pay dates: ${error instanceof Error ? error.message : 'Unknown error'}`,
//       );
//     }

//     if (periods.length === 0) {
//       console.warn(`⚠️ [generatePayDates] No periods generated for employee ${employeeId}`);
//       return { count: 0 };
//     }

//     const payDateData = periods.map((period, index) => {
//       return {
//         employeeId,
//         payDataId,
//         startsOn: period.startsOn,
//         endsOn: period.endsOn,

//         status: 'FUTURE' as const,
//       };
//     });

//     try {
//       const batchSize = 100;
//       let totalCreated = 0;
//       const totalBatches = Math.ceil(payDateData.length / batchSize);

//       for (let i = 0; i < payDateData.length; i += batchSize) {
//         const batchNumber = Math.floor(i / batchSize) + 1;
//         const batchStartTime = Date.now();
//         const batch = payDateData.slice(i, i + batchSize);

//         const result = await prisma.payDate.createMany({
//           data: batch,
//           skipDuplicates: true,
//         });

//         totalCreated += result.count;

//         const batchDuration = Date.now() - batchStartTime;
//       }

//       const totalDuration = Date.now() - startTime;

//       return { count: totalCreated };
//     } catch (error) {
//       console.error(`❌ [generatePayDates] Error creating pay date records:`, {
//         error: error,

//         employeeId,
//         payDataId,
//         periodsCount: periods.length,
//       });

//       // Log the specific data that failed
//       if (error instanceof Error && error.message.includes('Unique constraint')) {
//         console.error(
//           `❌ [generatePayDates] Duplicate pay date detected for employee ${employeeId}`,
//         );

//         const existingDates = await prisma.payDate.findMany({
//           where: { employeeId },
//           select: { startsOn: true, endsOn: true },
//           orderBy: { startsOn: 'asc' },
//         });

//         console.error(`📊 [generatePayDates] Existing pay dates for employee ${employeeId}:`, {
//           count: existingDates.length,
//           periods: existingDates.map((d) => ({
//             startsOn: d.startsOn.toISOString(),
//             endsOn: d.endsOn.toISOString(),
//           })),
//         });

//         // Try to identify which new period conflicts
//         const conflictingPeriod = periods.find((period) =>
//           existingDates.some(
//             (existing) => existing.startsOn <= period.endsOn && existing.endsOn >= period.startsOn,
//           ),
//         );

//         if (conflictingPeriod) {
//           console.error(`🔴 [generatePayDates] Conflicting period detected:`, {
//             startsOn: conflictingPeriod.startsOn.toISOString(),
//             endsOn: conflictingPeriod.endsOn.toISOString(),
//           });
//         }
//       }

//       throw new Error(
//         `Failed to create pay date records: ${
//           error instanceof Error ? error.message : 'Unknown error'
//         }`,
//       );
//     }
//   } catch (error) {
//     const totalDuration = Date.now() - startTime;
//     console.error(`🔥 [generatePayDates] Fatal error after ${totalDuration}ms:`, {
//       error: error,
//       employeeId,
//       payDataId,
//       branchId,
//       wageSystem,
//     });
//     throw error;
//   }
// }

// export async function deleteUnusedPayDates(employeeId: string) {
//   const startTime = Date.now();
//   const prisma = await getPrisma();
//   try {
//     const unusedPayDates = await prisma.payDate.findMany({
//       where: {
//         employeeId,
//         status: 'FUTURE',
//         ActualShift: {
//           none: {},
//         },
//       },
//       include: {
//         ActualShift: true,
//       },
//     });

//     const unusedPayDateIds = unusedPayDates.map((payDate) => payDate.id);

//     if (unusedPayDateIds.length === 0) {
//       return { count: 0 };
//     }

//     // Delete in batches to avoid overwhelming the database
//     const batchSize = 50;
//     let totalDeleted = 0;
//     const totalBatches = Math.ceil(unusedPayDateIds.length / batchSize);

//     for (let i = 0; i < unusedPayDateIds.length; i += batchSize) {
//       const batchNumber = Math.floor(i / batchSize) + 1;
//       const batchStartTime = Date.now();
//       const batchIds = unusedPayDateIds.slice(i, i + batchSize);

//       const result = await prisma.payDate.deleteMany({
//         where: {
//           id: { in: batchIds },
//         },
//       });

//       totalDeleted += result.count;

//       const batchDuration = Date.now() - batchStartTime;
//     }

//     return { count: totalDeleted };
//   } catch (error) {
//     const totalDuration = Date.now() - startTime;
//     console.error(`❌ [deleteUnusedPayDates] Error after ${totalDuration}ms:`, {
//       error: error,
//       employeeId,
//     });
//     throw new Error(
//       `Failed to delete unused pay dates: ${
//         error instanceof Error ? error.message : 'Unknown error'
//       }`,
//     );
//   }
// }

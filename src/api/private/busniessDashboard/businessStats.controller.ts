// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import util from 'util';
// import { CurrencyInfo, formatCurrencyAmount } from './currency/currency.util';

// type BusinessStatsQuery = {
//   startDate?: string;
//   endDate?: string;
//   branchId?: string;
//   employeeId?: string;
// };
// const LATE_GRACE_PERIOD_MINUTES = 3;
// const prisma = await getPrisma();
// export function getMinutesBetween(start?: Date | null, end?: Date | null): number {
//   if (!start || !end) return 0;
//   return Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));
// }

// export function toHours(minutes: number): number {
//   return Number((minutes / 60).toFixed(2));
// }

// export function money(value: number): number {
//   return Number(value.toFixed(2));
// }

// export function getDateKey(date: Date): string {
//   return date.toISOString().slice(0, 10);
// }

// // Helper to calculate hourly rate from salary
// export function calculateHourlyRateFromSalary(
//   monthlySalary: number,
//   weeklyHours: number,
//   workingDaysPerWeek: number,
// ): number {
//   const averageWorkingDaysPerMonth = (() => {
//     switch (workingDaysPerWeek) {
//       case 1:
//         return 4.33;
//       case 2:
//         return 8.67;
//       case 3:
//         return 13.0;
//       case 4:
//         return 17.33;
//       case 5:
//         return 21.67;
//       case 6:
//         return 26.0;
//       case 7:
//         return 30.42;
//       default:
//         return 21.67;
//     }
//   })();

//   const dailyHours = weeklyHours / workingDaysPerWeek;
//   const averageWorkingHoursPerMonth = dailyHours * averageWorkingDaysPerMonth;
//   return monthlySalary / averageWorkingHoursPerMonth;
// }

// // Helper to get expected scheduled minutes from shift template (optimized with caching)
// const expectedScheduledMinutesCache = new Map<string, Promise<number>>();

// export async function getExpectedScheduledMinutes(
//   employeeId: string,
//   branchId: string,
//   rangeStart: Date,
//   rangeEnd: Date,
// ): Promise<number> {
//   const cacheKey = `${employeeId}-${rangeStart.toISOString()}-${rangeEnd.toISOString()}`;

//   // Check cache
//   if (expectedScheduledMinutesCache.has(cacheKey)) {
//     return expectedScheduledMinutesCache.get(cacheKey)!;
//   }

//   const promise = (async () => {
//     const startTime = Date.now();

//     try {
//       const [timezone, employeeShiftTemplate, branchWeekends] = await Promise.all([
//         prisma.branch.findUnique({
//           where: { id: branchId },
//           select: {
//             timezone: { select: { name: true } },
//             business: { select: { currency: true } },
//           },
//         }),
//         prisma.employeeShiftTemplate.findFirst({
//           where: {
//             employeeId,
//             isActive: true,
//             canceledOn: null,
//           },
//           include: {
//             shiftTemplate: {
//               include: {
//                 shiftTemplatedays: {
//                   where: { isActive: true },
//                   include: {
//                     weekday: true,
//                   },
//                 },
//               },
//             },
//           },
//         }),
//         prisma.branchWeekend.findMany({
//           where: { branchId, isWeekend: true },
//           select: { weekDay: { select: { name: true } } },
//         }),
//       ]);

//       if (!employeeShiftTemplate?.shiftTemplate?.shiftTemplatedays.length) {
//         return 0;
//       }

//       const branchTimezone = timezone?.timezone?.name || 'UTC';
//       const weekdays = employeeShiftTemplate.shiftTemplate.shiftTemplatedays;
//       const weekendDayNames = branchWeekends.map((w) => w.weekDay.name.toUpperCase());

//       const dates: Date[] = [];
//       const currentDate = new Date(rangeStart);
//       while (currentDate <= rangeEnd) {
//         dates.push(new Date(currentDate));
//         currentDate.setDate(currentDate.getDate() + 1);
//       }

//       let totalScheduledMinutes = 0;

//       for (const date of dates) {
//         const weekdayName = new Intl.DateTimeFormat('en-US', {
//           weekday: 'long',
//           timeZone: branchTimezone,
//         }).format(date);

//         const isWeekend = weekendDayNames.includes(weekdayName.toUpperCase());
//         if (isWeekend) continue;

//         const templateDay = weekdays.find(
//           (day) => day.weekday.name.toUpperCase() === weekdayName.toUpperCase(),
//         );

//         if (templateDay) {
//           const scheduledStart = new Date(date);
//           scheduledStart.setUTCHours(
//             templateDay.startTime.getUTCHours(),
//             templateDay.startTime.getUTCMinutes(),
//             0,
//             0,
//           );

//           const scheduledEnd = new Date(date);
//           scheduledEnd.setUTCHours(
//             templateDay.endTime.getUTCHours(),
//             templateDay.endTime.getUTCMinutes(),
//             0,
//             0,
//           );

//           const shouldAddNextDay = templateDay.isEndNextDay || scheduledEnd <= scheduledStart;

//           if (shouldAddNextDay) {
//             scheduledEnd.setUTCDate(scheduledEnd.getUTCDate() + 1);
//           }

//           const minutes = getMinutesBetween(scheduledStart, scheduledEnd);
//           totalScheduledMinutes += minutes;
//         }
//       }

//       return totalScheduledMinutes;
//     } catch (error) {
//       const duration = Date.now() - startTime;
//       console.error(
//         `  ❌ [getExpectedScheduledMinutes] Error for employee ${employeeId} after ${duration}ms:`,
//         error,
//       );
//       return 0;
//     }
//   })();

//   // Store in cache
//   expectedScheduledMinutesCache.set(cacheKey, promise);

//   // Clean up cache after 1 minute (optional)
//   setTimeout(() => {
//     expectedScheduledMinutesCache.delete(cacheKey);
//   }, 60000);

//   return promise;
// }

// // Helper to calculate actual worked hours for a shift (accounting for breaks)
// export function getActualWorkedHoursForShift(
//   shift: any,
//   useCurrentTimeForInProgress = true,
// ): number {
//   if (!shift.startTime) {
//     if (shift.status === 'in_progress') {
//       console.warn(
//         `    ⏰ Shift ${shift.id} has no startTime but is in_progress - this shouldn't happen`,
//       );
//     }
//     return 0;
//   }

//   let endTime = shift.endTime;

//   if (!endTime && shift.status === 'in_progress' && useCurrentTimeForInProgress) {
//     endTime = new Date();
//   }

//   if (!endTime) {
//     return 0;
//   }

//   const grossMinutes = getMinutesBetween(shift.startTime, endTime);

//   let breakMinutes = 0;
//   if (shift.actualBreaks && shift.actualBreaks.length > 0) {
//     breakMinutes = shift.actualBreaks.reduce((total: number, breakItem: any) => {
//       const breakStart = breakItem.startBreakTime;
//       let breakEnd = breakItem.endBreakTime;

//       if (breakStart && !breakEnd && breakItem.progressStatus === 'in_progress') {
//         breakEnd = new Date();
//       }

//       if (breakStart && breakEnd) {
//         return total + getMinutesBetween(breakStart, breakEnd);
//       }
//       return total;
//     }, 0);
//   }

//   return (grossMinutes - breakMinutes) / 60;
// }

// // Helper to calculate overtime for a shift
// export function calculateOvertimeForShift(
//   shift: any,
//   dailyActualHours: number,
//   weeklyCumulativeHours: number,
//   overtimeRule: any,
// ): { regularHours: number; overtimeHours: number; doubleTimeHours: number } {
//   const shiftActualHours = getActualWorkedHoursForShift(shift, true);
//   let regularHours = shiftActualHours;
//   let overtimeHours = 0;
//   let doubleTimeHours = 0;

//   const isHolidayShift = !!shift.branchHolidayId;

//   if (isHolidayShift) {
//     return { regularHours: 0, overtimeHours: shiftActualHours, doubleTimeHours: 0 };
//   }

//   const hoursBeforeThisShift = dailyActualHours - shiftActualHours;

//   if (dailyActualHours > overtimeRule.dailyThresholdHours) {
//     const regularAvailable = Math.max(0, overtimeRule.dailyThresholdHours - hoursBeforeThisShift);
//     regularHours = Math.min(shiftActualHours, regularAvailable);
//     const remainingHours = shiftActualHours - regularHours;

//     if (dailyActualHours > overtimeRule.doubleTimeDailyHours) {
//       const doubleTimeAvailable = Math.max(
//         0,
//         overtimeRule.doubleTimeDailyHours - (hoursBeforeThisShift + regularHours),
//       );
//       overtimeHours = Math.min(remainingHours, doubleTimeAvailable);
//       doubleTimeHours = remainingHours - overtimeHours;
//     } else {
//       overtimeHours = remainingHours;
//       doubleTimeHours = 0;
//     }
//   } else {
//     regularHours = shiftActualHours;
//     overtimeHours = 0;
//     doubleTimeHours = 0;
//   }

//   if (weeklyCumulativeHours > overtimeRule.weeklyThresholdHours) {
//     const weeklyOvertimeHours = Math.min(
//       shiftActualHours,
//       weeklyCumulativeHours - overtimeRule.weeklyThresholdHours,
//     );

//     if (weeklyOvertimeHours > 0) {
//       const convertibleRegularHours = Math.min(regularHours, weeklyOvertimeHours);
//       regularHours -= convertibleRegularHours;
//       overtimeHours += convertibleRegularHours;
//     }
//   }

//   return { regularHours, overtimeHours, doubleTimeHours };
// }

// // Helper to get effective hourly rate from shift's payData
// export function getHourlyRateFromShiftPayData(payData: any): number {
//   if (!payData) return 0;

//   let rate = 0;
//   if (payData.wageSystem === 'HOURLY') {
//     rate = payData.hourlyWage ?? 0;
//   } else if (payData.wageSystem === 'SALARY') {
//     const monthlySalary = payData.monthlySalaray ?? 0;
//     const weeklyHours = payData.initialWeeklyHours ?? 40;
//     rate = calculateHourlyRateFromSalary(monthlySalary, weeklyHours, 5);
//   }

//   return rate;
// }

// // Helper function to get ISO week number
// export function getISOWeekNumber(date: Date): number {
//   const d = new Date(date);
//   d.setHours(0, 0, 0, 0);
//   d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
//   const week1 = new Date(d.getFullYear(), 0, 4);
//   return (
//     1 +
//     Math.round(((d.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7)
//   );
// }

// export async function businessStatsController(req: Request, res: Response): Promise<void> {
//   const startTime = Date.now();

//   try {
//     const profileId = req.profileId;
//     const { startDate, endDate, branchId, employeeId } = req.query as BusinessStatsQuery;

//     const now = new Date();
//     const rangeStart = startDate
//       ? new Date(startDate)
//       : new Date(now.getFullYear(), now.getMonth(), 1);
//     const rangeEnd = endDate ? new Date(endDate) : now;

//     rangeStart.setHours(0, 0, 0, 0);
//     rangeEnd.setHours(23, 59, 59, 999);

//     if (!profileId) {
//       console.error('❌ Unauthorized: No profileId provided');
//       res.status(401).json({ success: false, message: 'Unauthorized' });
//       return;
//     }

//     // -------------------------------------------------------
//     // STEP 1: Fetch managed branches
//     // -------------------------------------------------------
//     const branchQueryStart = Date.now();

//     const managedBranches = await prisma.branchManager.findMany({
//       where: {
//         profileId,
//         managerStatus: 'ACTIVE',
//         ...(branchId && branchId !== 'all' ? { branchId } : {}),
//       },
//       select: {
//         branchId: true,
//         branch: {
//           select: {
//             id: true,
//             name: true,
//             branchCode: true,
//             OvertimeRule: true,
//             PaySchedule: true,
//             business: { select: { currency: true } },
//           },
//         },
//       },
//     });

//     const branchIds = managedBranches.map((item) => item.branchId);
//     let currencyConfig: CurrencyInfo | null = null;
//     let businessCurrencyCode = 'USD';

//     if (branchIds.length === 0) {
//       console.warn('⚠️ No branches found for this manager');
//       res.status(200).json({
//         success: true,
//         message: 'No branches found.',
//         data: null,
//       });
//       return;
//     }
//     if (managedBranches.length > 0 && managedBranches[0].branch?.business?.currency) {
//       const bizCurrency = managedBranches[0].branch.business.currency;
//       currencyConfig = {
//         code: bizCurrency.code,
//         symbol: bizCurrency.symbol,
//         name: bizCurrency.name,
//         precision: bizCurrency.precision,
//         locale: bizCurrency.locale,
//       };
//       businessCurrencyCode = bizCurrency.code;
//     }

//     // Helper function to format currency
//     const formatCurrency = (amount: number): string => {
//       return formatCurrencyAmount(amount, currencyConfig);
//     };

//     // -------------------------------------------------------
//     // STEP 2: Fetch counts in parallel
//     // -------------------------------------------------------

//     const [totalEmployeesCount, activeEmployeesCount, totalBranchesCount, activeBranchesCount] =
//       await Promise.all([
//         prisma.employee.count({
//           where: { branchId: { in: branchId && branchId !== 'all' ? [branchId] : branchIds } },
//         }),
//         prisma.employee.count({
//           where: {
//             branchId: { in: branchId && branchId !== 'all' ? [branchId] : branchIds },
//             isActive: true,
//           },
//         }),
//         prisma.branch.count({
//           where: { id: { in: branchId && branchId !== 'all' ? [branchId] : branchIds } },
//         }),
//         prisma.branch.count({
//           where: {
//             id: { in: branchId && branchId !== 'all' ? [branchId] : branchIds },
//             status: 'ACTIVE',
//           },
//         }),
//       ]);

//     // -------------------------------------------------------
//     // STEP 3: Fetch employees, shifts, and attendance actions
//     // -------------------------------------------------------
//     const dataFetchStart = Date.now();

//     const employeeWhereClause: any = {
//       isActive: true,
//       branchId: { in: branchIds },
//     };

//     if (employeeId && employeeId !== 'all') {
//       employeeWhereClause.id = employeeId;
//     }

//     const [employees, shifts, attendanceActions] = await Promise.all([
//       prisma.employee.findMany({
//         where: employeeWhereClause,
//         select: {
//           id: true,
//           branchId: true,
//           paySchedule: true,
//           profile: {
//             select: {
//               id: true,
//               profileName: true,
//             },
//           },
//           EmployeeShiftTemplate: {
//             where: {
//               isActive: true,
//               canceledOn: null,
//             },
//             include: {
//               shiftTemplate: {
//                 include: {
//                   shiftTemplatedays: {
//                     where: { isActive: true },
//                     include: {
//                       weekday: true,
//                     },
//                   },
//                 },
//               },
//             },
//             take: 1,
//           },
//         },
//       }),
//       prisma.actualShift.findMany({
//         where: {
//           employeeId: {
//             in: employeeId && employeeId !== 'all' ? [employeeId] : undefined,
//           },
//           // ✅ Add this filter - only shifts from employees in managed branches
//           employee: {
//             branchId: { in: branchIds },
//           },
//           OR: [
//             { scheduledStartShift: { gte: rangeStart, lte: rangeEnd } },
//             { startTime: { gte: rangeStart, lte: rangeEnd } },
//           ],
//         },
//         include: {
//           actualBreaks: true,
//           branchHoliday: true,
//           payData: true,
//           employee: {
//             select: {
//               id: true,
//               branchId: true,
//               profile: { select: { profileName: true } },
//             },
//           },
//         },
//         orderBy: { startTime: 'asc' },
//       }),
//       prisma.shiftAttendanceAction.findMany({
//         where: {
//           employeeId: {
//             in: employeeId && employeeId !== 'all' ? [employeeId] : undefined,
//           },
//           employee: {
//             branchId: { in: branchIds },
//           },
//           createdAt: { gte: rangeStart, lte: rangeEnd },
//         },
//         select: {
//           id: true,
//           employeeId: true,
//           attendanceAction: true,
//           acknowledgementStatus: true,
//           createdAt: true,
//         },
//       }),
//     ]);

//     const employeeIds = employees.map((e) => e.id);

//     if (employeeIds.length === 0) {
//       console.warn('⚠️ No employees found');
//       res.status(200).json({
//         success: true,
//         message: 'No employees found.',
//         data: {
//           filters: {
//             startDate: rangeStart,
//             endDate: rangeEnd,
//             branchId: branchId ?? 'all',
//             employeeId: employeeId ?? 'all',
//           },
//         },
//       });
//       return;
//     }

//     // Log sample employees for debugging

//     // Log shift count by status
//     const shiftsByStatus = shifts.reduce(
//       (acc, shift) => {
//         const status = shift.status || 'unknown';
//         acc[status] = (acc[status] || 0) + 1;
//         return acc;
//       },
//       {} as Record<string, number>,
//     );

//     // Log attendance actions summary
//     const actionsByType = attendanceActions.reduce(
//       (acc, action) => {
//         const type = action.attendanceAction || 'UNKNOWN';
//         acc[type] = (acc[type] || 0) + 1;
//         return acc;
//       },
//       {} as Record<string, number>,
//     );

//     // -------------------------------------------------------
//     // STEP 4: Calculate expected scheduled minutes
//     // -------------------------------------------------------
//     const scheduledStart = Date.now();

//     const expectedScheduledMinutesPromises = employees.map((employee) =>
//       getExpectedScheduledMinutes(employee.id, employee.branchId, rangeStart, rangeEnd),
//     );

//     const expectedScheduledMinutesResults = await Promise.all(expectedScheduledMinutesPromises);
//     const expectedScheduledMinutesByEmployee = new Map<string, number>();

//     let totalScheduledMinutes = 0;
//     employees.forEach((employee, index) => {
//       const expectedMinutes = expectedScheduledMinutesResults[index];
//       expectedScheduledMinutesByEmployee.set(employee.id, expectedMinutes);
//       totalScheduledMinutes += expectedMinutes;
//     });

//     // -------------------------------------------------------
//     // STEP 5: Process shifts and calculate metrics
//     // -------------------------------------------------------
//     const processStart = Date.now();

//     // Initialize counters
//     let totalGrossMinutes = 0;
//     let totalBreakMinutes = 0;
//     let totalWorkedMinutes = 0;
//     let totalActualScheduledMinutes = 0;
//     let totalLateMinutes = 0;
//     let totalBaseWages = 0;
//     let totalOvertimePremium = 0;
//     let totalLaborCost = 0;
//     let completedShifts = 0;
//     let inProgressShifts = 0;
//     let lateShifts = 0;

//     const byBranchMap = new Map<
//       string,
//       {
//         branchId: string;
//         branchName: string;
//         employeeCount: number;
//         shiftCount: number;
//         workedMinutes: number;
//         scheduledMinutes: number;
//         actualScheduledMinutes: number;
//         lateMinutes: number;
//         lateShifts: number;
//         laborCost: number;
//         baseWages: number;
//         overtimePremium: number;
//       }
//     >();

//     const byEmployeeMap = new Map<
//       string,
//       {
//         employeeId: string;
//         employeeName: string;
//         branchId: string;
//         shiftCount: number;
//         workedMinutes: number;
//         scheduledMinutes: number;
//         actualScheduledMinutes: number;
//         lateMinutes: number;
//         lateShifts: number;
//         laborCost: number;
//         baseWages: number;
//         overtimePremium: number;
//       }
//     >();

//     const byDayMap = new Map<
//       string,
//       {
//         date: string;
//         workedMinutes: number;
//         scheduledMinutes: number;
//         laborCost: number;
//         baseWages: number;
//         overtimePremium: number;
//         lateMinutes: number;
//         shiftCount: number;
//       }
//     >();

//     // Count employees per branch
//     const employeeCountByBranch = new Map<string, number>();
//     for (const employee of employees) {
//       employeeCountByBranch.set(
//         employee.branchId,
//         (employeeCountByBranch.get(employee.branchId) || 0) + 1,
//       );
//     }

//     // Initialize branch map
//     for (const branch of managedBranches) {
//       byBranchMap.set(branch.branchId, {
//         branchId: branch.branchId,
//         branchName: branch.branch.name,
//         employeeCount: employeeCountByBranch.get(branch.branchId) || 0,
//         shiftCount: 0,
//         workedMinutes: 0,
//         scheduledMinutes: 0,
//         actualScheduledMinutes: 0,
//         lateMinutes: 0,
//         lateShifts: 0,
//         laborCost: 0,
//         baseWages: 0,
//         overtimePremium: 0,
//       });
//     }

//     // Helper function for minute calculation within range
//     const getMinutesInRange = (
//       start: Date | null,
//       end: Date | null,
//       rangeStart: Date,
//       rangeEnd: Date,
//       isInProgress = false,
//     ): number => {
//       if (!start) return 0;

//       let effectiveEnd = end;
//       if (!effectiveEnd && isInProgress) {
//         effectiveEnd = new Date();
//       }
//       if (!effectiveEnd) return 0;

//       const actualEnd = effectiveEnd <= rangeEnd ? effectiveEnd : rangeEnd;
//       const effectiveStart = start < rangeStart ? rangeStart : start;

//       if (effectiveStart > actualEnd) return 0;

//       return Math.max(0, Math.round((actualEnd.getTime() - effectiveStart.getTime()) / 60000));
//     };

//     // Group shifts by employee and date for daily calculations
//     const shiftsByEmployeeAndDate = new Map<string, Map<string, any[]>>();
//     for (const shift of shifts) {
//       const employeeId = shift.employeeId;
//       const dateKey = getDateKey(shift.startTime || shift.scheduledStartShift);

//       if (!shiftsByEmployeeAndDate.has(employeeId)) {
//         shiftsByEmployeeAndDate.set(employeeId, new Map());
//       }
//       const employeeShifts = shiftsByEmployeeAndDate.get(employeeId)!;
//       if (!employeeShifts.has(dateKey)) {
//         employeeShifts.set(dateKey, []);
//       }
//       employeeShifts.get(dateKey)!.push(shift);
//     }

//     // Sort shifts within each day by start time
//     for (const [employeeId, dateMap] of shiftsByEmployeeAndDate) {
//       for (const [dateKey, shiftsList] of dateMap) {
//         shiftsList.sort(
//           (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//         );
//       }
//     }

//     // Group shifts by employee and week for weekly calculations
//     const shiftsByEmployeeAndWeek = new Map<string, Map<number, any[]>>();
//     for (const shift of shifts) {
//       const employeeId = shift.employeeId;
//       const shiftDate = shift.startTime || shift.scheduledStartShift;
//       const weekNumber = getISOWeekNumber(shiftDate);

//       if (!shiftsByEmployeeAndWeek.has(employeeId)) {
//         shiftsByEmployeeAndWeek.set(employeeId, new Map());
//       }
//       const employeeWeeks = shiftsByEmployeeAndWeek.get(employeeId)!;
//       if (!employeeWeeks.has(weekNumber)) {
//         employeeWeeks.set(weekNumber, []);
//       }
//       employeeWeeks.get(weekNumber)!.push(shift);
//     }

//     // Calculate weekly cumulative actual hours for each employee
//     const weeklyCumulativeHoursMap = new Map<string, Map<string, number>>();
//     for (const [employeeId, weekMap] of shiftsByEmployeeAndWeek) {
//       for (const [weekNumber, weekShifts] of weekMap) {
//         weekShifts.sort(
//           (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//         );

//         let cumulativeHours = 0;
//         for (const shift of weekShifts) {
//           cumulativeHours += getActualWorkedHoursForShift(shift, true);
//           const key = `${employeeId}-${weekNumber}-${shift.id}`;
//           if (!weeklyCumulativeHoursMap.has(employeeId)) {
//             weeklyCumulativeHoursMap.set(employeeId, new Map());
//           }
//           weeklyCumulativeHoursMap.get(employeeId)!.set(key, cumulativeHours);
//         }
//       }
//     }

//     const laborCostBreakdown = {
//       shiftsWithPayData: 0,
//       shiftsWithoutPayData: 0,
//       totalRegularWages: 0,
//       totalOvertimeWages: 0,
//       totalDoubleTimeWages: 0,
//     };

//     let shiftsProcessed = 0;

//     // Process each shift
//     for (const shift of shifts) {
//       shiftsProcessed++;
//       const hourlyRate = getHourlyRateFromShiftPayData(shift.payData);

//       if (!shift.payData) {
//         laborCostBreakdown.shiftsWithoutPayData++;
//       } else {
//         laborCostBreakdown.shiftsWithPayData++;
//       }

//       const shiftStart = shift.startTime;
//       const shiftEnd = shift.endTime;
//       const scheduledStart = shift.scheduledStartShift;
//       const scheduledEnd = shift.scheduledEndShift;

//       const grossMinutesInRange = getMinutesInRange(
//         shiftStart,
//         shiftEnd,
//         rangeStart,
//         rangeEnd,
//         shift.status === 'in_progress',
//       );

//       let breakMinutesInRange = 0;
//       for (const breakItem of shift.actualBreaks) {
//         const breakStart = breakItem.startBreakTime;
//         let breakEnd = breakItem.endBreakTime;

//         if (breakStart && !breakEnd && breakItem.progressStatus === 'in_progress') {
//           breakEnd = new Date();
//         }

//         if (breakStart && breakEnd) {
//           const breakStartInRange = breakStart < rangeStart ? rangeStart : breakStart;
//           const breakEndInRange = breakEnd < rangeEnd ? breakEnd : rangeEnd;

//           if (breakStartInRange < breakEndInRange) {
//             breakMinutesInRange += Math.max(
//               0,
//               Math.round((breakEndInRange.getTime() - breakStartInRange.getTime()) / 60000),
//             );
//           }
//         }
//       }

//       const workedMinutesInRange = Math.max(0, grossMinutesInRange - breakMinutesInRange);
//       const workedHoursInRange = workedMinutesInRange / 60;

//       let scheduledMinutesInRange = 0;
//       if (scheduledStart && scheduledEnd) {
//         scheduledMinutesInRange = getMinutesInRange(
//           scheduledStart,
//           scheduledEnd,
//           rangeStart,
//           rangeEnd,
//         );
//         totalActualScheduledMinutes += scheduledMinutesInRange;

//         const branch = byBranchMap.get(shift.employee.branchId);
//         if (branch) {
//           branch.actualScheduledMinutes += scheduledMinutesInRange;
//         }
//       }

//       let lateMinutesInRange = 0;
//       if (shiftStart && scheduledStart && shiftStart <= rangeEnd) {
//         const lateThreshold = Math.max(
//           0,
//           Math.round((shiftStart.getTime() - scheduledStart.getTime()) / 60000),
//         );
//         if (lateThreshold > 0 && shiftStart >= rangeStart) {
//           lateMinutesInRange = lateThreshold;
//         }
//       }

//       const branch = managedBranches.find((b) => b.branchId === shift.employee.branchId);
//       const overtimeRule = branch?.branch.OvertimeRule[0] || {
//         weeklyThresholdHours: 40,
//         dailyThresholdHours: 8,
//         doubleTimeDailyHours: 12,
//         overtimeMultiplier: 1.5,
//         doubleTimeMultiplier: 2,
//         holidayMultiplier: 1.5,
//       };

//       const dateKey = getDateKey(shift.startTime || shift.scheduledStartShift);
//       const employeeShiftsOnDate =
//         shiftsByEmployeeAndDate.get(shift.employeeId)?.get(dateKey) || [];

//       let dailyActualCumulativeHours = 0;
//       for (const s of employeeShiftsOnDate) {
//         dailyActualCumulativeHours += getActualWorkedHoursForShift(s, true);
//         if (s.id === shift.id) break;
//       }

//       const shiftDateForWeek = shift.startTime || shift.scheduledStartShift;
//       const weekNumber = getISOWeekNumber(shiftDateForWeek);
//       const weeklyCumulativeKey = `${shift.employeeId}-${weekNumber}-${shift.id}`;
//       const weeklyCumulativeHours =
//         weeklyCumulativeHoursMap.get(shift.employeeId)?.get(weeklyCumulativeKey) || 0;

//       const { regularHours, overtimeHours, doubleTimeHours } = calculateOvertimeForShift(
//         shift,
//         dailyActualCumulativeHours,
//         weeklyCumulativeHours,
//         overtimeRule,
//       );

//       const regularWages = regularHours * hourlyRate;
//       const overtimeWages = overtimeHours * hourlyRate * overtimeRule.overtimeMultiplier;
//       const doubleTimeWages = doubleTimeHours * hourlyRate * overtimeRule.doubleTimeMultiplier;
//       const baseWages = regularWages;
//       const overtimePremium = overtimeWages + doubleTimeWages;
//       const shiftLaborCost = baseWages + overtimePremium;

//       laborCostBreakdown.totalRegularWages += regularWages;
//       laborCostBreakdown.totalOvertimeWages += overtimeWages;
//       laborCostBreakdown.totalDoubleTimeWages += doubleTimeWages;

//       totalGrossMinutes += grossMinutesInRange;
//       totalBreakMinutes += breakMinutesInRange;
//       totalWorkedMinutes += workedMinutesInRange;
//       totalLateMinutes += lateMinutesInRange;
//       totalBaseWages += baseWages;
//       totalOvertimePremium += overtimePremium;
//       totalLaborCost += shiftLaborCost;

//       if (shift.status === 'completed') completedShifts++;
//       if (shift.status === 'in_progress') inProgressShifts++;
//       if (lateMinutesInRange > LATE_GRACE_PERIOD_MINUTES) lateShifts++;

//       const branchStats = byBranchMap.get(shift.employee.branchId);
//       if (branchStats) {
//         branchStats.shiftCount++;
//         branchStats.workedMinutes += workedMinutesInRange;
//         branchStats.lateMinutes += lateMinutesInRange;
//         branchStats.laborCost += shiftLaborCost;
//         branchStats.baseWages += baseWages;
//         branchStats.overtimePremium += overtimePremium;
//         if (lateMinutesInRange > 0) branchStats.lateShifts++;
//       }

//       // const employeeItem = byEmployeeMap.get(shift.employeeId) ?? {
//       //   employeeId: shift.employeeId,
//       //   employeeName: shift.employee.profile.profileName,
//       //   branchId: shift.employee.branchId,
//       //   shiftCount: 0,
//       //   workedMinutes: 0,
//       //   scheduledMinutes: 0,
//       //   actualScheduledMinutes: 0,
//       //   lateMinutes: 0,
//       //   lateShifts: 0,
//       //   laborCost: 0,
//       //   baseWages: 0,
//       //   overtimePremium: 0,
//       // };
//       // employeeItem.shiftCount++;
//       // employeeItem.workedMinutes += workedMinutesInRange;
//       // employeeItem.actualScheduledMinutes += scheduledMinutesInRange;
//       // employeeItem.lateMinutes += lateMinutesInRange;
//       // employeeItem.laborCost += shiftLaborCost;
//       // employeeItem.baseWages += baseWages;
//       // employeeItem.overtimePremium += overtimePremium;
//       // if (lateMinutesInRange > 0) employeeItem.lateShifts++;
//       // byEmployeeMap.set(shift.employeeId, employeeItem);

//       // const dayItem = byDayMap.get(dateKey) ?? {
//       //   date: dateKey,
//       //   workedMinutes: 0,
//       //   scheduledMinutes: 0,
//       //   laborCost: 0,
//       //   baseWages: 0,
//       //   overtimePremium: 0,
//       //   lateMinutes: 0,
//       //   shiftCount: 0,
//       // };
//       // dayItem.shiftCount++;
//       // dayItem.workedMinutes += workedMinutesInRange;
//       // dayItem.scheduledMinutes += scheduledMinutesInRange;
//       // dayItem.laborCost += shiftLaborCost;
//       // dayItem.baseWages += baseWages;
//       // dayItem.overtimePremium += overtimePremium;
//       // dayItem.lateMinutes += lateMinutesInRange;
//       // byDayMap.set(dateKey, dayItem);
//     }

//     // Add scheduled minutes to branches and employees
//     // for (const employee of employees) {
//     //   const expectedMinutes = expectedScheduledMinutesByEmployee.get(employee.id) || 0;

//     //   const branch = byBranchMap.get(employee.branchId);
//     //   if (branch) {
//     //     branch.scheduledMinutes += expectedMinutes;
//     //   }

//     //   const employeeItem = byEmployeeMap.get(employee.id);
//     //   if (employeeItem) {
//     //     employeeItem.scheduledMinutes = expectedMinutes;
//     //   } else {
//     //     byEmployeeMap.set(employee.id, {
//     //       employeeId: employee.id,
//     //       employeeName: employee.profile.profileName,
//     //       branchId: employee.branchId,
//     //       shiftCount: 0,
//     //       workedMinutes: 0,
//     //       scheduledMinutes: expectedMinutes,
//     //       actualScheduledMinutes: 0,
//     //       lateMinutes: 0,
//     //       lateShifts: 0,
//     //       laborCost: 0,
//     //       baseWages: 0,
//     //       overtimePremium: 0,
//     //     });
//     //   }
//     // }

//     // Calculate pending actions
//     const pendingActions = attendanceActions.filter(
//       (item) => item.acknowledgementStatus === 'PENDING',
//     );
//     const lateReportedCount = pendingActions.filter(
//       (item) => item.attendanceAction === 'LATE',
//     ).length;
//     const absentReportedCount = pendingActions.filter(
//       (item) => item.attendanceAction === 'ABSENCE',
//     ).length;
//     const pendingActionCount = pendingActions.length;

//     // Calculate rates
//     const attendanceRate =
//       totalScheduledMinutes > 0
//         ? Number(Math.min(100, (totalWorkedMinutes / totalScheduledMinutes) * 100).toFixed(2))
//         : 0;

//     const onTimeShifts = shifts.filter((shift) => {
//       let shiftLateMinutes = 0;
//       if (shift.startTime && shift.scheduledStartShift) {
//         shiftLateMinutes = Math.max(
//           0,
//           Math.round((shift.startTime.getTime() - shift.scheduledStartShift.getTime()) / 60000),
//         );
//       }
//       return shiftLateMinutes <= LATE_GRACE_PERIOD_MINUTES;
//     }).length;

//     const punctualityRate =
//       shifts.length > 0 ? Number(((onTimeShifts / shifts.length) * 100).toFixed(2)) : 0;

//     const response = {
//       success: true,
//       message: 'Business statistics retrieved successfully.',
//       data: {
//         filters: {
//           startDate: rangeStart,
//           endDate: rangeEnd,
//           branchId: branchId ?? 'all',
//           employeeId: employeeId ?? 'all',
//         },
//         globalCounts: {
//           totalEmployees: totalEmployeesCount,
//           activeEmployees: activeEmployeesCount,
//           totalBranches: totalBranchesCount,
//           activeBranches: activeBranchesCount,
//         },
//         summary: {
//           branchCount: managedBranches.length,
//           employeeCount: employees.length,
//           shiftCount: shifts.length,
//           completedShifts,
//           inProgressShifts,
//           totalGrossMinutes,
//           totalBreakMinutes,
//           totalWorkedMinutes,
//           totalScheduledMinutes,
//           totalGrossHours: toHours(totalGrossMinutes),
//           totalBreakHours: toHours(totalBreakMinutes),
//           totalWorkedHours: toHours(totalWorkedMinutes),
//           totalScheduledHours: toHours(totalScheduledMinutes),
//           lateShifts,
//           totalLateMinutes,
//           averageLateMinutes: lateShifts > 0 ? Math.round(totalLateMinutes / lateShifts) : 0,
//           lateReportedCount,
//           absentReportedCount,
//           pendingActionCount,
//           attendanceRate,
//           punctualityRate,
//         },
//         cost: {
//           totalBaseWages: money(totalBaseWages),
//           totalBaseWagesFormatted: formatCurrency(totalBaseWages),
//           totalOvertimePremium: money(totalOvertimePremium),
//           totalOvertimePremiumFormatted: formatCurrency(totalOvertimePremium),
//           totalLaborCost: money(totalLaborCost),
//           totalLaborCostFormatted: formatCurrency(totalLaborCost),
//           avgHourlyLaborCost:
//             totalWorkedMinutes > 0 ? money(totalLaborCost / (totalWorkedMinutes / 60)) : 0,
//           avgHourlyLaborCostFormatted:
//             totalWorkedMinutes > 0
//               ? formatCurrency(totalLaborCost / (totalWorkedMinutes / 60))
//               : formatCurrency(0),
//           currency: {
//             code: businessCurrencyCode,
//             config: currencyConfig,
//           },
//         },
//         // byBranch: Array.from(byBranchMap.values()).map((item) => ({
//         //   branchId: item.branchId,
//         //   branchName: item.branchName,
//         //   employeeCount: item.employeeCount,
//         //   shiftCount: item.shiftCount,
//         //   workedMinutes: item.workedMinutes,
//         //   scheduledMinutes: item.scheduledMinutes,
//         //   actualScheduledMinutes: item.actualScheduledMinutes,
//         //   lateMinutes: item.lateMinutes,
//         //   lateShifts: item.lateShifts,
//         //   laborCost: money(item.laborCost),
//         //   baseWages: money(item.baseWages),
//         //   overtimePremium: money(item.overtimePremium),
//         //   workedHours: toHours(item.workedMinutes),
//         //   scheduledHours: toHours(item.scheduledMinutes),
//         //   attendanceRate: item.scheduledMinutes > 0
//         //     ? Number(Math.min(100, (item.workedMinutes / item.scheduledMinutes) * 100).toFixed(2))
//         //     : 0,
//         // })),
//         // byEmployee: Array.from(byEmployeeMap.values()).map((item) => ({
//         //   employeeId: item.employeeId,
//         //   employeeName: item.employeeName,
//         //   branchId: item.branchId,
//         //   shiftCount: item.shiftCount,
//         //   workedMinutes: item.workedMinutes,
//         //   scheduledMinutes: item.scheduledMinutes,
//         //   actualScheduledMinutes: item.actualScheduledMinutes,
//         //   lateMinutes: item.lateMinutes,
//         //   lateShifts: item.lateShifts,
//         //   laborCost: money(item.laborCost),
//         //   baseWages: money(item.baseWages),
//         //   overtimePremium: money(item.overtimePremium),
//         //   workedHours: toHours(item.workedMinutes),
//         //   scheduledHours: toHours(item.scheduledMinutes),
//         //   averageLateMinutes: item.lateShifts > 0 ? Math.round(item.lateMinutes / item.lateShifts) : 0,
//         //   attendanceRate: item.scheduledMinutes > 0
//         //     ? Number(Math.min(100, (item.workedMinutes / item.scheduledMinutes) * 100).toFixed(2))
//         //     : 0,
//         // })),
//         // byDay: Array.from(byDayMap.values())
//         //   .sort((a, b) => a.date.localeCompare(b.date))
//         //   .map((item) => ({
//         //     date: item.date,
//         //     workedMinutes: item.workedMinutes,
//         //     scheduledMinutes: item.scheduledMinutes,
//         //     laborCost: money(item.laborCost),
//         //     baseWages: money(item.baseWages),
//         //     overtimePremium: money(item.overtimePremium),
//         //     lateMinutes: item.lateMinutes,
//         //     shiftCount: item.shiftCount,
//         //     workedHours: toHours(item.workedMinutes),
//         //   })),
//       },
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     const duration = Date.now() - startTime;
//     console.error('\n' + '='.repeat(80));
//     console.error('❌ [businessStatsController] ERROR OCCURRED');
//     console.error('='.repeat(80));
//     console.error(`⏱️  Failed after ${duration}ms (${(duration / 1000).toFixed(2)}s)`);
//     console.error(
//       `🔥 Error Type: ${error instanceof Error ? error.constructor.name : typeof error}`,
//     );
//     console.error(`🔥 Error Message: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     console.error(`🔥 Error Stack: ${error instanceof Error ? error.stack : 'No stack trace'}`);
//     console.error('='.repeat(80) + '\n');

//     res.status(500).json({
//       success: false,
//       message: 'Failed to retrieve business statistics.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// }

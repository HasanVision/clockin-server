// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { BranchHolidayUtil } from '../../branch/Manager/holiday/holiday';
// import { CurrencyInfo, formatCurrencyAmount } from '../../busniessDashboard/currency/currency.util';
// import { getISOWeekNumber } from '../../../../zod';
// import { safeParam } from '../../../express-helpers';

// async function getCurrencyConfig(
//   employee: any,
//   wageSystem: any,
// ): Promise<{
//   currency: CurrencyInfo | null;
//   source: string;
//   code: string | null;
// }> {
//   const prisma = await getPrisma();
//   let currencyCode = null;
//   let currencySource = 'NONE';
//   let currencyConfig: CurrencyInfo | null = null;

//   // Priority 1: Business currency
//   if (employee.branch?.business?.currency) {
//     const bizCurrency = employee.branch.business.currency;
//     currencyConfig = {
//       code: bizCurrency.code,
//       symbol: bizCurrency.symbol,
//       name: bizCurrency.name,
//       precision: bizCurrency.precision,
//       locale: bizCurrency.locale,
//     };
//     currencyCode = bizCurrency.code;
//     currencySource = 'BUSINESS';
//   }
//   // Priority 2: Employee pay data currency (enum)
//   else if (wageSystem?.Currency) {
//     currencyCode = wageSystem.Currency;
//     currencySource = 'EMPLOYEE_PAY_DATA';

//     // Fetch full currency config for the enum value
//     const currencyConfigData = await prisma.currencyConfig.findUnique({
//       where: { code: currencyCode },
//       select: {
//         code: true,
//         symbol: true,
//         name: true,
//         precision: true,
//         locale: true,
//         isActive: true,
//       },
//     });

//     if (currencyConfigData) {
//       currencyConfig = {
//         code: currencyConfigData.code,
//         symbol: currencyConfigData.symbol,
//         name: currencyConfigData.name,
//         precision: currencyConfigData.precision,
//         locale: currencyConfigData.locale,
//       };
//     }
//   }

//   if (!currencyCode) {
//     console.warn('No currency found for employee:', employee.id);
//   }

//   return {
//     currency: currencyConfig,
//     source: currencySource,
//     code: currencyCode,
//   };
// }

// // Helper function to get branch's current date/time in local timezone
// function getBranchDayInfo(branchTimezone: string, referenceDate?: Date) {
//   const now = referenceDate || new Date();
//   const branchNow = new Date(now.toLocaleString('en-US', { timeZone: branchTimezone }));

//   return {
//     branchNow,
//     year: branchNow.getFullYear(),
//     month: branchNow.getMonth(),
//     day: branchNow.getDate(),
//     hours: branchNow.getHours(),
//     minutes: branchNow.getMinutes(),
//   };
// }

// // Helper function to convert UTC to branch timezone
// function convertUTCToBranchTimezone(utcDate: Date, branchTimezone: string): Date {
//   return new Date(utcDate.toLocaleString('en-US', { timeZone: branchTimezone }));
// }

// // Helper function to copy time to a specific date in branch timezone
// function copyTimeToDateInBranchTimezone(
//   targetDate: Date,
//   templateTime: Date,
//   branchTimezone: string,
// ): Date {
//   const templateBranchTime = new Date(
//     templateTime.toLocaleString('en-US', { timeZone: branchTimezone }),
//   );
//   const hours = templateBranchTime.getHours();
//   const minutes = templateBranchTime.getMinutes();
//   const seconds = templateBranchTime.getSeconds();

//   const targetBranchDate = new Date(
//     targetDate.toLocaleString('en-US', { timeZone: branchTimezone }),
//   );
//   const year = targetBranchDate.getFullYear();
//   const month = targetBranchDate.getMonth();
//   const day = targetBranchDate.getDate();

//   const result = new Date(year, month, day, hours, minutes, seconds);
//   const utcResult = new Date(result.toLocaleString('en-US', { timeZone: 'UTC' }));

//   return utcResult;
// }

// // Helper function to get date key in branch timezone
// function getDateKeyInBranchTimezone(date: Date, branchTimezone: string): string {
//   const branchDate = new Date(date.toLocaleString('en-US', { timeZone: branchTimezone }));
//   return branchDate.toISOString().slice(0, 10);
// }

// // Helper function to get weekday name in branch timezone
// function getWeekdayNameInBranchTimezone(date: Date, branchTimezone: string): string {
//   return new Intl.DateTimeFormat('en-US', {
//     weekday: 'long',
//     timeZone: branchTimezone,
//   }).format(date);
// }

// // FIXED: Treat UTC dates as branch calendar dates directly
// function getPayPeriodDatesInBranchTimezone(
//   startUTC: Date,
//   endUTC: Date,
//   branchTimezone: string,
// ): Date[] {
//   const dates: Date[] = [];

//   const start = new Date(
//     Date.UTC(startUTC.getUTCFullYear(), startUTC.getUTCMonth(), startUTC.getUTCDate(), 0, 0, 0, 0),
//   );

//   const end = new Date(
//     Date.UTC(endUTC.getUTCFullYear(), endUTC.getUTCMonth(), endUTC.getUTCDate(), 0, 0, 0, 0),
//   );

//   const cursor = new Date(start);
//   while (cursor <= end) {
//     dates.push(new Date(cursor));
//     cursor.setUTCDate(cursor.getUTCDate() + 1);
//   }

//   return dates;
// }

// // Default overtime rules
// const DEFAULT_OVERTIME_RULES = {
//   weeklyThresholdHours: 40,
//   dailyThresholdHours: 8,
//   doubleTimeDailyHours: 12,
//   overtimeMultiplier: 1.5,
//   doubleTimeMultiplier: 2.0,
//   holidayMultiplier: 1.5,
// };

// export async function getOvertimeRules(ruleId: string | null) {
//   if (!ruleId) {
//     return DEFAULT_OVERTIME_RULES;
//   }
//   const prisma = await getPrisma();
//   const rule = await prisma.overtimeRule.findUnique({
//     where: { id: ruleId },
//   });

//   return rule || DEFAULT_OVERTIME_RULES;
// }

// // Batch version for multiple overtime rules
// async function getOvertimeRulesBatch(ruleIds: (string | null)[]) {
//   const uniqueIds = [...new Set(ruleIds.filter((id): id is string => id !== null))];

//   if (uniqueIds.length === 0) {
//     return ruleIds.map(() => DEFAULT_OVERTIME_RULES);
//   }
//   const prisma = await getPrisma();
//   const rules = await prisma.overtimeRule.findMany({
//     where: { id: { in: uniqueIds } },
//   });

//   const ruleMap = new Map(rules.map((r) => [r.id, r]));

//   return ruleIds.map((ruleId) =>
//     ruleId ? ruleMap.get(ruleId) || DEFAULT_OVERTIME_RULES : DEFAULT_OVERTIME_RULES,
//   );
// }

// function calculateWorkingDaysPerMonth(workingDaysPerWeek: number): number {
//   const result = (() => {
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
//   return result;
// }

// function calculateTimelinessScore(
//   minLate: number,
//   minEarly: number,
//   onTimeArrived: boolean,
//   onTimeLeft: boolean,
// ): number {
//   let score = 100;
//   if (minLate > 0) {
//     const latePenalty = Math.min(minLate * 2, 50);
//     score -= latePenalty;
//   }
//   if (minEarly > 0) {
//     const earlyPenalty = Math.min(minEarly * 1, 25);
//     score -= earlyPenalty;
//   }
//   if (onTimeArrived && onTimeLeft) {
//     score += 5;
//   }
//   return Math.max(0, Math.min(100, score));
// }

// function money(value: number): number {
//   return Number(value.toFixed(2));
// }

// function getMinutesBetween(start?: Date | null, end?: Date | null): number {
//   if (!start || !end) return 0;
//   return Math.max(0, Math.round((end.getTime() - start.getTime()) / (1000 * 60)));
// }

// // Main reusable function that returns data without sending response
// export async function getEmployeePayCycleData(
//   identifier: { employeeId: string } | { profileId: string },
//   selectedPayDateId: string,
// ): Promise<any> {
//   const employeeId = 'employeeId' in identifier ? identifier.employeeId : undefined;
//   const profileId = 'profileId' in identifier ? identifier.profileId : undefined;

//   const employeeWhereCondition = employeeId ? { id: employeeId } : { profileId: profileId };
//   const prisma = await getPrisma();
//   const [employee, payDateDetails] = await Promise.all([
//     prisma.employee.findUnique({
//       where: employeeWhereCondition,
//       select: {
//         id: true,
//         branchId: true,
//         branch: {
//           select: {
//             name: true,
//             timezone: { select: { name: true } },
//             business: { select: { currencyCode: true, currency: true } },
//           },
//         },
//         profile: {
//           select: { user: { select: { firstName: true, lastName: true } } },
//         },
//         EmployeeShiftTemplate: {
//           where: {
//             isActive: true,
//             canceledOn: null,
//           },
//           select: {
//             shiftTemplate: {
//               select: {
//                 id: true,
//                 shiftName: true,
//                 shiftTemplatedays: {
//                   where: { isActive: true },
//                   select: {
//                     id: true,
//                     isEndNextDay: true,
//                     weekdayId: true,
//                     startTime: true,
//                     endTime: true,
//                     weekday: {
//                       select: {
//                         id: true,
//                         name: true,
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//           take: 1,
//         },
//       },
//     }),
//     prisma.payDate.findUnique({
//       where: {
//         id: selectedPayDateId,
//       },
//       select: {
//         id: true,
//         endsOn: true,
//         startsOn: true,
//         isActive: true,

//         employeeId: true,
//         status: true,
//         payroll: { include: { bonuses: true, deductions: true } },
//       },
//     }),
//   ]);

//   if (!employee) {
//     throw new Error('Employee not found');
//   }

//   const firstName = employee.profile?.user?.firstName || '';
//   const lastName = employee.profile?.user?.lastName || '';
//   const employeeFullName = `${firstName} ${lastName}`.trim();

//   if (!payDateDetails) {
//     throw new Error('Pay date not found for this employee');
//   }

//   const activeShiftTemplate = employee.EmployeeShiftTemplate[0] ?? null;
//   const branchTimezone = employee.branch.timezone?.name ?? 'UTC';

//   // -------------------------------------------------------
//   // OPTIMIZATION 2: Fetch shift data, attendance, and wage system in parallel
//   // -------------------------------------------------------
//   const [shiftData, attendanceActions, wageSystem, branchWorkWeek] = await Promise.all([
//     prisma.actualShift.findMany({
//       where: {
//         employeeId,
//         payDateId: selectedPayDateId,
//       },
//       include: {
//         actualBreaks: true,
//         payData: true,
//         ShiftEditRequest: { include: { ShiftEditBreakDispute: true } },
//         actualShiftManagerActions: true,
//         branchHoliday: true,
//       },
//       orderBy: { startTime: 'desc' },
//     }),
//     prisma.shiftAttendanceAction.findMany({
//       where: {
//         employeeId,
//         createdAt: {
//           gte: payDateDetails.startsOn,
//           lt: payDateDetails.endsOn,
//         },
//       },
//       select: {
//         id: true,
//         attendanceAction: true,
//         acknowledgementStatus: true,
//         note: true,
//         estimatedArrivalTime: true,
//         createdAt: true,
//       },
//       orderBy: {
//         createdAt: 'desc',
//       },
//     }),
//     prisma.employeePayData.findFirst({
//       where: { employeeId: employee.id, status: 'CURRENT' },
//       select: {
//         wageSystem: true,
//         hourlyWage: true,
//         monthlySalaray: true,
//         initialWeeklyHours: true,
//         Currency: true,
//       },
//     }),

//     // Always fetch branch weekends (cheap query, avoids conditional branching)
//     prisma.branchWeekend.findMany({
//       where: { branchId: employee.branchId, isWeekend: true },
//       select: { weekDay: { select: { name: true } } },
//     }),
//   ]);

//   const {
//     currency: currencyConfig,
//     source: currencySource,
//     code: currencyCode,
//   } = await getCurrencyConfig(employee, wageSystem);

//   // Helper function using your existing formatCurrencyAmount
//   const formatCurrency = (amount: number) => formatCurrencyAmount(amount, currencyConfig);

//   const payPeriodDates = getPayPeriodDatesInBranchTimezone(
//     payDateDetails.startsOn,
//     payDateDetails.endsOn,
//     branchTimezone,
//   );

//   const scheduledShiftDays = activeShiftTemplate?.shiftTemplate.shiftTemplatedays ?? [];

//   const scheduledWorkDays = payPeriodDates.flatMap((date) => {
//     const year = date.getUTCFullYear();
//     const month = date.getUTCMonth();
//     const day = date.getUTCDate();

//     const branchDateAtMidnight = new Date(Date.UTC(year, month, day, 0, 0, 0, 0));
//     const branchDateForWeekday = convertUTCToBranchTimezone(branchDateAtMidnight, branchTimezone);
//     const weekdayName = getWeekdayNameInBranchTimezone(branchDateForWeekday, branchTimezone);
//     const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

//     return scheduledShiftDays
//       .filter((shiftDay) => shiftDay.weekday.name === weekdayName)
//       .map((shiftDay) => {
//         const branchDate = new Date(Date.UTC(year, month, day, 0, 0, 0, 0));
//         const scheduledStartShift = copyTimeToDateInBranchTimezone(
//           branchDate,
//           shiftDay.startTime,
//           branchTimezone,
//         );
//         let scheduledEndShift = copyTimeToDateInBranchTimezone(
//           branchDate,
//           shiftDay.endTime,
//           branchTimezone,
//         );

//         const shouldAddNextDay = shiftDay.isEndNextDay || scheduledEndShift <= scheduledStartShift;

//         if (shouldAddNextDay) {
//           const nextDayBranchDate = new Date(Date.UTC(year, month, day + 1, 0, 0, 0, 0));
//           scheduledEndShift = copyTimeToDateInBranchTimezone(
//             nextDayBranchDate,
//             shiftDay.endTime,
//             branchTimezone,
//           );
//         }

//         return {
//           date: dateKey,
//           weekdayName,
//           shiftTemplateDayId: shiftDay.id,
//           weekdayId: shiftDay.weekdayId,
//           scheduledStartShift,
//           scheduledEndShift,
//           scheduledMinutes: getMinutesBetween(scheduledStartShift, scheduledEndShift),
//         };
//       });
//   });

//   const calculationBreakdown: any = {
//     hourlyRate: {
//       baseRate: 0,
//       source: 'DEFAULT',
//     },
//     overtimeCalculations: [],
//     summaryBreakdown: {
//       totalRegularEarnings: '',
//       totalOvertimeEarnings: '',
//       totalHolidayEarnings: '',
//       formulas: {
//         regularEarnings: 'regularHours × hourlyRate',
//         overtimeEarnings: '(overtimeHours × overtimeRate) + (doubleTimeHours × doubleTimeRate)',
//         holidayEarnings: 'holidayHours × (hourlyRate × holidayMultiplier)',
//       },
//     },
//   };

//   // Calculate hourly rate based on wage system
//   if (wageSystem?.wageSystem === 'HOURLY') {
//     calculationBreakdown.hourlyRate = {
//       baseRate: wageSystem.hourlyWage || 0,
//       source: 'HOURLY',
//     };
//   } else if (
//     wageSystem?.wageSystem === 'SALARY' &&
//     wageSystem.monthlySalaray &&
//     wageSystem.initialWeeklyHours
//   ) {
//     const weekendDayNames = branchWorkWeek.map((w) => w.weekDay.name.toUpperCase());
//     const weekDays = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

//     let workingDaysPerWeek = weekDays.filter((day) => !weekendDayNames.includes(day)).length;
//     if (workingDaysPerWeek === 0) workingDaysPerWeek = 5;

//     const averageWorkingDaysPerMonth = calculateWorkingDaysPerMonth(workingDaysPerWeek);
//     const dailyHours = wageSystem.initialWeeklyHours / workingDaysPerWeek;
//     const averageWorkingHoursPerMonth = dailyHours * averageWorkingDaysPerMonth;
//     const calculatedHourlyRate = wageSystem.monthlySalaray / averageWorkingHoursPerMonth;

//     calculationBreakdown.hourlyRate = {
//       baseRate: Math.round(calculatedHourlyRate * 100) / 100,
//       source: 'SALARY_CONVERTED',
//       conversionDetails: {
//         monthlySalary: wageSystem.monthlySalaray,
//         weeklyHours: wageSystem.initialWeeklyHours,
//         workingDaysPerWeek,
//         averageWorkingDaysPerMonth,
//         averageWorkingHoursPerMonth,
//         formula: `monthlySalary(${
//           wageSystem.monthlySalaray
//         }) ÷ averageWorkingHoursPerMonth(${averageWorkingHoursPerMonth.toFixed(2)}) = ${(
//           wageSystem.monthlySalaray / averageWorkingHoursPerMonth
//         ).toFixed(2)}`,
//       },
//     };
//   }

//   // -------------------------------------------------------
//   // OPTIMIZATION 3: Batch fetch all overtime rules at once
//   // -------------------------------------------------------
//   const overtimeRuleIds = shiftData.map((shift) => shift.overTimeRuleId);
//   const overtimeRulesMap = await getOvertimeRulesBatch(overtimeRuleIds);

//   // -------------------------------------------------------
//   // Process shifts with pre-fetched overtime rules
//   // -------------------------------------------------------
//   const processedShifts = shiftData.map((shift, idx) => {
//     const startTime = new Date(shift.startTime);
//     const endTime = shift.endTime ? new Date(shift.endTime) : new Date();

//     const grossShiftDurationMinutes = Math.round(
//       (endTime.getTime() - startTime.getTime()) / (1000 * 60),
//     );

//     const holiday = shift.branchHoliday;
//     const isHolidayShift = !!shift.branchHolidayId;

//     let shiftTotalbreakDurationMinutes = 0;
//     let breakCount = 0;

//     if (shift.actualBreaks && shift.actualBreaks.length > 0) {
//       breakCount = shift.actualBreaks.length;
//       shiftTotalbreakDurationMinutes = shift.actualBreaks.reduce((total, breakItem) => {
//         const breakStart = new Date(breakItem.startBreakTime);
//         const breakEnd = breakItem.endBreakTime ? new Date(breakItem.endBreakTime) : new Date();
//         const breakDuration = Math.round((breakEnd.getTime() - breakStart.getTime()) / (1000 * 60));
//         return total + breakDuration;
//       }, 0);
//     }

//     const netShiftDurationMinutes = grossShiftDurationMinutes - shiftTotalbreakDurationMinutes;
//     const netShiftDurationHours = netShiftDurationMinutes / 60;

//     let scheduledDurationMinutes = 0;
//     if (shift.scheduledStartShift && shift.scheduledEndShift) {
//       scheduledDurationMinutes = getMinutesBetween(
//         new Date(shift.scheduledStartShift),
//         new Date(shift.scheduledEndShift),
//       );
//     }

//     let minLate = 0;
//     let minEarly = 0;
//     let onTimeArrived = false;
//     let onTimeLeft = false;

//     if (shift.scheduledStartShift) {
//       const scheduledStart = new Date(shift.scheduledStartShift);
//       const arrivalDiff = Math.round(
//         (startTime.getTime() - scheduledStart.getTime()) / (1000 * 60),
//       );

//       if (arrivalDiff > 1) {
//         minLate = arrivalDiff;
//         onTimeArrived = false;
//       } else if (arrivalDiff < -1) {
//         minEarly = Math.abs(arrivalDiff);
//         onTimeArrived = false;
//       } else {
//         onTimeArrived = true;
//       }
//     }

//     if (shift.scheduledEndShift && shift.endTime) {
//       const scheduledEnd = new Date(shift.scheduledEndShift);
//       const actualEnd = new Date(shift.endTime);
//       const departureDiff = Math.round(
//         (actualEnd.getTime() - scheduledEnd.getTime()) / (1000 * 60),
//       );

//       if (departureDiff < -1) {
//         minEarly = Math.max(minEarly, Math.abs(departureDiff));
//         onTimeLeft = false;
//       } else if (departureDiff > 1) {
//         onTimeLeft = false;
//       } else {
//         onTimeLeft = true;
//       }
//     }

//     const overtimeRules = overtimeRulesMap[idx];
//     const shiftBranchDate = convertUTCToBranchTimezone(startTime, branchTimezone);
//     const ISOWeekNumber = shift.ISOWeekNumber || getISOWeekNumber(shiftBranchDate);

//     return {
//       ...shift,
//       breakCount,
//       grossShiftDurationMinutes,
//       shiftTotalbreakDurationMinutes,
//       netShiftDurationMinutes,
//       netShiftDurationHours,
//       minLate,
//       minEarly,
//       onTimeArrived,
//       onTimeLeft,
//       scheduledDurationMinutes,
//       ISOWeekNumber,
//       timelinessScore: calculateTimelinessScore(minLate, minEarly, onTimeArrived, onTimeLeft),
//       overtimeRules,
//       holiday,
//       isHoliday: isHolidayShift,
//       regularHours: 0,
//       overtimeHours: 0,
//       doubleTimeHours: 0,
//       overtimeEarnings: 0,
//     };
//   });

//   // Rest of the function remains the same...
//   const shiftsByDay: { [key: string]: any[] } = {};
//   processedShifts.forEach((shift) => {
//     const shiftBranchDate = convertUTCToBranchTimezone(new Date(shift.startTime), branchTimezone);
//     const shiftDate = getDateKeyInBranchTimezone(shiftBranchDate, branchTimezone);
//     if (!shiftsByDay[shiftDate]) {
//       shiftsByDay[shiftDate] = [];
//     }
//     shiftsByDay[shiftDate].push(shift);
//   });

//   Object.keys(shiftsByDay).forEach((dayKey) => {
//     shiftsByDay[dayKey].sort(
//       (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//     );
//   });

//   const shiftsByWeek: { [key: string]: any[] } = {};
//   processedShifts.forEach((shift) => {
//     const weekKey = shift.ISOWeekNumber?.toString() || 'unknown';
//     if (!shiftsByWeek[weekKey]) {
//       shiftsByWeek[weekKey] = [];
//     }
//     shiftsByWeek[weekKey].push(shift);
//   });

//   const weeklyCumulativeHours: { [key: string]: number[] } = {};
//   Object.keys(shiftsByWeek).forEach((weekKey) => {
//     const weekShifts = shiftsByWeek[weekKey];
//     weekShifts.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
//     weeklyCumulativeHours[weekKey] = weekShifts.reduce((accumulator, shift, index) => {
//       const previousTotal = index > 0 ? accumulator[index - 1] : 0;
//       accumulator.push(previousTotal + shift.netShiftDurationHours);
//       return accumulator;
//     }, [] as number[]);
//   });

//   const shiftsWithOvertime = processedShifts.map((shift) => {
//     const shiftBranchDate = convertUTCToBranchTimezone(new Date(shift.startTime), branchTimezone);
//     const shiftDate = getDateKeyInBranchTimezone(shiftBranchDate, branchTimezone);
//     const dayShifts = shiftsByDay[shiftDate] || [];
//     const shiftIndexInDay = dayShifts.findIndex((s) => s.id === shift.id);
//     const dayHoursBeforeThisShift = dayShifts
//       .slice(0, shiftIndexInDay)
//       .reduce((total, dayShift) => total + dayShift.netShiftDurationHours, 0);

//     let regularHours = shift.netShiftDurationHours;
//     let overtimeHours = 0;
//     let doubleTimeHours = 0;
//     const isHolidayShift = shift.isHoliday;

//     if (isHolidayShift) {
//       regularHours = 0;
//       overtimeHours = shift.netShiftDurationHours;
//     } else {
//       const dailyThreshold = shift.overtimeRules.dailyThresholdHours;
//       const doubleTimeThreshold = shift.overtimeRules.doubleTimeDailyHours;

//       const regularAvailable = Math.max(0, dailyThreshold - dayHoursBeforeThisShift);
//       regularHours = Math.min(shift.netShiftDurationHours, regularAvailable);
//       let remainingHours = shift.netShiftDurationHours - regularHours;
//       const hoursBeforeOvertimePart = dayHoursBeforeThisShift + regularHours;
//       const overtimeAvailableBeforeDoubleTime = Math.max(
//         0,
//         doubleTimeThreshold - hoursBeforeOvertimePart,
//       );
//       overtimeHours = Math.min(remainingHours, overtimeAvailableBeforeDoubleTime);
//       remainingHours -= overtimeHours;
//       doubleTimeHours = remainingHours;
//     }

//     const weekKey = shift.ISOWeekNumber?.toString() || 'unknown';
//     const weekShifts = shiftsByWeek[weekKey] || [];
//     const shiftIndexInWeek = weekShifts.findIndex((s) => s.id === shift.id);
//     const cumulativeWeeklyHours = weeklyCumulativeHours[weekKey]?.[shiftIndexInWeek] || 0;
//     let weeklyOvertimeApplied = 0;

//     if (!isHolidayShift) {
//       const weeklyThreshold = shift.overtimeRules.weeklyThresholdHours;
//       if (cumulativeWeeklyHours > weeklyThreshold) {
//         const weeklyOvertimeHours = Math.min(
//           shift.netShiftDurationHours,
//           cumulativeWeeklyHours - weeklyThreshold,
//         );
//         if (weeklyOvertimeHours > 0) {
//           const convertibleRegularHours = Math.min(regularHours, weeklyOvertimeHours);
//           weeklyOvertimeApplied = convertibleRegularHours;
//           regularHours -= convertibleRegularHours;
//           overtimeHours += convertibleRegularHours;
//         }
//       }
//     }

//     let earnings = 0;
//     let overtimeEarnings = 0;

//     if (shift.payData && shift.payData.hourlyWage) {
//       const regularRate = shift.payData.hourlyWage;
//       const overtimeRate = regularRate * shift.overtimeRules.overtimeMultiplier;
//       const doubleTimeRate = regularRate * shift.overtimeRules.doubleTimeMultiplier;
//       const holidayRate = regularRate * shift.overtimeRules.holidayMultiplier;

//       if (isHolidayShift) {
//         overtimeEarnings = overtimeHours * holidayRate;
//       } else {
//         earnings = regularHours * regularRate;
//         overtimeEarnings = overtimeHours * overtimeRate + doubleTimeHours * doubleTimeRate;
//       }
//     }

//     calculationBreakdown.overtimeCalculations.push({
//       shiftId: shift.id,
//       shiftDate: shiftDate,
//       regularHours: parseFloat(regularHours.toFixed(2)),
//       overtimeHours: parseFloat(overtimeHours.toFixed(2)),
//       doubleTimeHours: parseFloat(doubleTimeHours.toFixed(2)),
//       calculationSteps: {
//         dailyThreshold: shift.overtimeRules.dailyThresholdHours,
//         doubleTimeThreshold: shift.overtimeRules.doubleTimeDailyHours,
//         weeklyThreshold: shift.overtimeRules.weeklyThresholdHours,
//         dayHoursBeforeShift: parseFloat(dayHoursBeforeThisShift.toFixed(2)),
//         regularAvailable: parseFloat(
//           Math.max(0, shift.overtimeRules.dailyThresholdHours - dayHoursBeforeThisShift).toFixed(2),
//         ),
//         overtimeAvailableBeforeDoubleTime: parseFloat(
//           Math.max(
//             0,
//             shift.overtimeRules.doubleTimeDailyHours - (dayHoursBeforeThisShift + regularHours),
//           ).toFixed(2),
//         ),
//         cumulativeWeeklyHoursBeforeShift: parseFloat(
//           (cumulativeWeeklyHours - shift.netShiftDurationHours).toFixed(2),
//         ),
//         weeklyOvertimeAdjustment: parseFloat(weeklyOvertimeApplied.toFixed(2)),
//       },
//       rates: {
//         regularRate: shift.payData?.hourlyWage || 0,
//         overtimeRate: (shift.payData?.hourlyWage || 0) * shift.overtimeRules.overtimeMultiplier,
//         doubleTimeRate: (shift.payData?.hourlyWage || 0) * shift.overtimeRules.doubleTimeMultiplier,
//         holidayRate: isHolidayShift
//           ? (shift.payData?.hourlyWage || 0) * shift.overtimeRules.holidayMultiplier
//           : undefined,
//       },
//       isHoliday: isHolidayShift,
//     });

//     return {
//       ...shift,
//       regularHours: parseFloat(regularHours.toFixed(2)),
//       overtimeHours: parseFloat(overtimeHours.toFixed(2)),
//       doubleTimeHours: parseFloat(doubleTimeHours.toFixed(2)),
//       premiumHours: parseFloat((overtimeHours + doubleTimeHours).toFixed(2)),
//       earnings: parseFloat(earnings.toFixed(2)),
//       earningsFormatted: formatCurrency(earnings),
//       overtimeEarnings: parseFloat(overtimeEarnings.toFixed(2)),
//       overtimeEarningsFormatted: formatCurrency(overtimeEarnings),
//       totalEarnings: parseFloat((earnings + overtimeEarnings).toFixed(2)),
//       totalEarningsFormatted: formatCurrency(earnings + overtimeEarnings),
//       cumulativeWeeklyHours: parseFloat(cumulativeWeeklyHours.toFixed(2)),
//       isHoliday: isHolidayShift,
//       holiday: shift.holiday,
//       // Optional: format rate values if needed
//       hourlyRateFormatted: shift.payData?.hourlyWage
//         ? formatCurrency(shift.payData.hourlyWage)
//         : null,
//     };
//   });

//   // Calculate totals
//   let totalMinutesLate = 0;
//   let totalMinutesEarly = 0;

//   for (const shift of shiftsWithOvertime) {
//     totalMinutesLate += shift.minLate || 0;
//     totalMinutesEarly += shift.minEarly || 0;
//   }

//   const holidayShifts = shiftsWithOvertime.filter((shift) => shift.isHoliday);
//   const totalHolidayHours = holidayShifts.reduce(
//     (total, shift) => total + shift.netShiftDurationHours,
//     0,
//   );
//   const totalHolidayEarnings = holidayShifts.reduce(
//     (total, shift) => total + shift.overtimeEarnings,
//     0,
//   );
//   const totalBreakCount = shiftsWithOvertime.reduce((total, shift) => total + shift.breakCount, 0);
//   const totalBreakDurationMinutes = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.shiftTotalbreakDurationMinutes,
//     0,
//   );
//   const totalGrossDurationMinutes = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.grossShiftDurationMinutes,
//     0,
//   );
//   const totalNetDurationMinutes = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.netShiftDurationMinutes,
//     0,
//   );
//   const onTimeArrivalCount = shiftsWithOvertime.filter((shift) => shift.onTimeArrived).length;
//   const onTimeDepartureCount = shiftsWithOvertime.filter((shift) => shift.onTimeLeft).length;
//   const totalRegularEarnings = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.earnings,
//     0,
//   );
//   const totalOvertimeEarnings = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.overtimeEarnings,
//     0,
//   );
//   const totalEarnings = totalRegularEarnings + totalOvertimeEarnings;
//   const totalRegularHours = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.regularHours,
//     0,
//   );
//   const totalOvertimeHours = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.overtimeHours,
//     0,
//   );
//   const totalDoubleTimeHours = shiftsWithOvertime.reduce(
//     (total, shift) => total + shift.doubleTimeHours,
//     0,
//   );
//   const totalPremiumHours = totalOvertimeHours + totalDoubleTimeHours;

//   const overtimeRate =
//     calculationBreakdown.hourlyRate.baseRate *
//     (shiftsWithOvertime[0]?.overtimeRules?.overtimeMultiplier || 1.5);
//   const doubleTimeRate =
//     calculationBreakdown.hourlyRate.baseRate *
//     (shiftsWithOvertime[0]?.overtimeRules?.doubleTimeMultiplier || 2.0);
//   const holidayRate =
//     calculationBreakdown.hourlyRate.baseRate *
//     (shiftsWithOvertime[0]?.overtimeRules?.holidayMultiplier || 1.5);

//   calculationBreakdown.summaryBreakdown.totalRegularEarnings = `${totalRegularHours.toFixed(
//     2,
//   )} hours × ${calculationBreakdown.hourlyRate.baseRate} = ${totalRegularEarnings.toFixed(2)}`;
//   calculationBreakdown.summaryBreakdown.totalOvertimeEarnings = `${totalOvertimeHours.toFixed(
//     2,
//   )} OT hours × ${overtimeRate.toFixed(2)} + ${totalDoubleTimeHours.toFixed(
//     2,
//   )} DT hours × ${doubleTimeRate.toFixed(2)} = ${totalOvertimeEarnings.toFixed(2)}`;
//   calculationBreakdown.summaryBreakdown.totalHolidayEarnings =
//     totalHolidayHours > 0
//       ? `${totalHolidayHours.toFixed(2)} hours × ${holidayRate.toFixed(
//           2,
//         )} = ${totalHolidayEarnings.toFixed(2)}`
//       : 'No holiday hours';

//   const weeklyBreakdown = Object.keys(shiftsByWeek).map((weekKey) => {
//     const weekShifts = shiftsByWeek[weekKey];
//     const totalWeekHours = weekShifts.reduce(
//       (total, shift) => total + shift.netShiftDurationHours,
//       0,
//     );
//     const weekShiftsWithOvertime = shiftsWithOvertime.filter((shift) =>
//       weekShifts.some((ws) => ws.id === shift.id),
//     );
//     const totalWeekOvertime = weekShiftsWithOvertime.reduce(
//       (total, shift) => total + shift.overtimeHours,
//       0,
//     );
//     const totalWeekDoubleTime = weekShiftsWithOvertime.reduce(
//       (total, shift) => total + shift.doubleTimeHours,
//       0,
//     );
//     const totalWeekPremium = totalWeekOvertime + totalWeekDoubleTime;
//     const totalWeekRegular = weekShiftsWithOvertime.reduce(
//       (total, shift) => total + shift.regularHours,
//       0,
//     );

//     return {
//       weekNumber: parseInt(weekKey),
//       totalHours: parseFloat(totalWeekHours.toFixed(2)),
//       totalRegularHours: parseFloat(totalWeekRegular.toFixed(2)),
//       totalOvertimeHours: parseFloat(totalWeekOvertime.toFixed(2)),
//       totalDoubleTimeHours: parseFloat(totalWeekDoubleTime.toFixed(2)),
//       totalPremiumHours: parseFloat(totalWeekPremium.toFixed(2)),
//       shiftCount: weekShifts.length,
//     };
//   });

//   const totalScheduledMinutes = scheduledWorkDays.reduce(
//     (total, day) => total + day.scheduledMinutes,
//     0,
//   );
//   const totalScheduledHours = parseFloat((totalScheduledMinutes / 60).toFixed(2));

//   const actualShiftByScheduledDate = new Map<string, any>();
//   for (const shift of shiftsWithOvertime) {
//     if (!shift.scheduledStartShift) continue;
//     const shiftBranchDate = convertUTCToBranchTimezone(
//       new Date(shift.scheduledStartShift),
//       branchTimezone,
//     );
//     actualShiftByScheduledDate.set(
//       getDateKeyInBranchTimezone(shiftBranchDate, branchTimezone),
//       shift,
//     );
//   }

//   const nowBranch = getBranchDayInfo(branchTimezone).branchNow;
//   const relevantScheduledWorkDays = scheduledWorkDays.filter((scheduledDay) => {
//     const actualShift = actualShiftByScheduledDate.get(scheduledDay.date);
//     const scheduledEndBranch = convertUTCToBranchTimezone(
//       scheduledDay.scheduledEndShift,
//       branchTimezone,
//     );
//     return Boolean(actualShift) || nowBranch > scheduledEndBranch;
//   });

//   const noShowScheduledDays = relevantScheduledWorkDays.filter((scheduledDay) => {
//     const actualShift = actualShiftByScheduledDate.get(scheduledDay.date);
//     return (
//       !actualShift &&
//       nowBranch > convertUTCToBranchTimezone(scheduledDay.scheduledEndShift, branchTimezone)
//     );
//   });

//   const lateReportedCount = attendanceActions.filter(
//     (action) => action.attendanceAction === 'LATE',
//   ).length;
//   const absentReportedCount = attendanceActions.filter(
//     (action) => action.attendanceAction === 'ABSENCE',
//   ).length;
//   const pendingActionCount = attendanceActions.filter(
//     (action) => action.acknowledgementStatus === 'PENDING',
//   ).length;

//   const workedVsScheduledRate =
//     totalScheduledHours > 0
//       ? parseFloat(((totalNetDurationMinutes / 60 / totalScheduledHours) * 100).toFixed(2))
//       : 0;

//   const completedShifts = shiftsWithOvertime.filter((shift) => shift.status === 'completed').length;
//   const punctualityRate =
//     shiftsWithOvertime.length > 0
//       ? parseFloat(((onTimeArrivalCount / shiftsWithOvertime.length) * 100).toFixed(2))
//       : 0;

//   const hourlyEquivalent =
//     wageSystem?.hourlyWage ??
//     (wageSystem?.monthlySalaray && wageSystem?.initialWeeklyHours
//       ? wageSystem.monthlySalaray / 4.33 / wageSystem.initialWeeklyHours
//       : 0);
//   const hourlyEquivalentFormatted = formatCurrency(hourlyEquivalent);
//   const estimatedScheduledCost = money(totalScheduledHours * hourlyEquivalent);
//   const estimatedScheduledCostFormatted = formatCurrency(estimatedScheduledCost);

//   const missedShiftValue = money(
//     (noShowScheduledDays.reduce((total, day) => total + day.scheduledMinutes, 0) / 60) *
//       hourlyEquivalent,
//   );
//   const missedShiftValueFormatted = formatCurrency(missedShiftValue);

//   const latenessCostExposure = money((totalMinutesLate / 60) * hourlyEquivalent);
//   const latenessCostExposureFormatted = formatCurrency(latenessCostExposure);

//   const insights = {
//     schedule: {
//       shiftTemplateId: activeShiftTemplate?.shiftTemplate.id ?? null,
//       shiftName: activeShiftTemplate?.shiftTemplate.shiftName ?? null,
//       timezone: branchTimezone,
//       payPeriodDayCount: payPeriodDates.length,
//       scheduledWorkingDayCount: scheduledWorkDays.length,
//       scheduledHours: totalScheduledHours,
//     },
//     pay: {
//       wageSystem: wageSystem?.wageSystem ?? null,
//       currency: wageSystem?.Currency,
//       hourlyEquivalent: money(hourlyEquivalent),
//       hourlyEquivalentFormatted,
//       monthlySalary: wageSystem?.monthlySalaray ?? null,
//       initialWeeklyHours: wageSystem?.initialWeeklyHours ?? null,
//     },
//     costImpact: {
//       estimatedScheduledCost,
//       estimatedScheduledCostFormatted,
//       actualEarnings: money(totalEarnings),
//       regularEarnings: money(totalRegularEarnings),
//       overtimeEarnings: money(totalOvertimeEarnings),
//       holidayEarnings: money(totalHolidayEarnings),
//       missedShiftValue,
//       missedShiftValueFormatted,
//       latenessCostExposure,
//       latenessCostExposureFormatted,
//       differenceFromSchedule: money(totalEarnings - estimatedScheduledCost),
//     },
//     attendance: {
//       scheduledShifts: scheduledWorkDays.length,
//       actualShifts: shiftsWithOvertime.length,
//       completedShifts,
//       inProgressShifts: shiftsWithOvertime.filter((shift) => shift.status === 'in_progress').length,
//       noShowShifts: noShowScheduledDays.length,
//       lateShifts: shiftsWithOvertime.filter((shift) => shift.minLate > 0).length,
//       totalMinutesLate,
//       averageLateMinutes:
//         shiftsWithOvertime.filter((shift) => shift.minLate > 0).length > 0
//           ? Math.round(
//               totalMinutesLate / shiftsWithOvertime.filter((shift) => shift.minLate > 0).length,
//             )
//           : 0,
//       lateReportedCount,
//       absentReportedCount,
//       pendingActionCount,
//       punctualityRate,
//       workedVsScheduledRate,
//       noShowScheduledDays,
//     },
//     warnings: [
//       ...(noShowScheduledDays.length > 0
//         ? [
//             {
//               type: 'NO_SHOW' as const,
//               severity: 'danger' as const,
//               message: `${noShowScheduledDays.length} scheduled shifts were missed in this pay period.`,
//             },
//           ]
//         : []),
//       ...(totalMinutesLate > 0
//         ? [
//             {
//               type: 'LATENESS' as const,
//               severity: 'warning' as const,
//               message: `${totalMinutesLate} total minutes late across this pay period.`,
//             },
//           ]
//         : []),
//       ...(totalPremiumHours > 0
//         ? [
//             {
//               type: 'OVERTIME' as const,
//               severity: 'warning' as const,
//               message: `${parseFloat(
//                 totalPremiumHours.toFixed(2),
//               )} premium hours detected (${parseFloat(
//                 totalOvertimeHours.toFixed(2),
//               )} overtime, ${parseFloat(totalDoubleTimeHours.toFixed(2))} double time).`,
//             },
//           ]
//         : []),
//     ],
//   };

//   const totalPaidAmount =
//     payDateDetails.payroll?.reduce((sum: number, p: any) => {
//       // Only include processed payrolls
//       if (p.disbursementType === 'PARTIAL' || p.disbursementType === 'FULL') {
//         return sum + (p.partialAmount || p.netPay || 0);
//       }
//       return sum;
//     }, 0) || 0;

//   // Calculate remaining gross pay
//   const remainingGrossPay = totalEarnings - totalPaidAmount;
//   const remainingGrossPayFormatted = formatCurrency(remainingGrossPay);

//   // Calculate total paid amount formatted
//   const totalPaidAmountFormatted = formatCurrency(totalPaidAmount);

//   // Check if full payment was already made
//   const isFullyPaid = totalPaidAmount >= totalEarnings;

//   // const formatEarningsWithCurrency =  formatCurrencyAmount()

//   return {
//     employee: {
//       id: employee.id,
//       firstName,
//       lastName,
//       fullName: employeeFullName,
//     },
//     payDateDetails,

//     shift: shiftsWithOvertime.map((shift: any) => ({
//       ...shift,
//       // Add formatted earnings to each shift
//       earningsFormatted: formatCurrency(shift.earnings || 0),
//       overtimeEarningsFormatted: formatCurrency(shift.overtimeEarnings || 0),
//       totalEarningsFormatted: formatCurrency((shift.earnings || 0) + (shift.overtimeEarnings || 0)),
//     })),
//     summary: {
//       totalShifts: shiftsWithOvertime.length,
//       holidayShifts: holidayShifts.length,
//       totalHolidayHours: parseFloat(totalHolidayHours.toFixed(2)),
//       totalHolidayEarnings: parseFloat(totalHolidayEarnings.toFixed(2)),
//       totalBreakCount,
//       totalBreakDurationMinutes,
//       totalBreakDurationHours: parseFloat((totalBreakDurationMinutes / 60).toFixed(2)),
//       totalGrossDurationMinutes,
//       totalGrossDurationHours: parseFloat((totalGrossDurationMinutes / 60).toFixed(2)),
//       totalNetDurationMinutes,
//       totalNetDurationHours: parseFloat((totalNetDurationMinutes / 60).toFixed(2)),
//       totalMinutesLate,
//       totalMinutesEarly,
//       totalRegularHours: parseFloat(totalRegularHours.toFixed(2)),
//       totalOvertimeHours: parseFloat(totalOvertimeHours.toFixed(2)),
//       totalDoubleTimeHours: parseFloat(totalDoubleTimeHours.toFixed(2)),
//       totalRegularEarnings: parseFloat(totalRegularEarnings.toFixed(2)),
//       totalOvertimeEarnings: parseFloat(totalOvertimeEarnings.toFixed(2)),
//       totalEarnings: parseFloat(totalEarnings.toFixed(2)),
//       onTimeArrivalCount,
//       onTimeDepartureCount,
//       totalPremiumHours: parseFloat(totalPremiumHours.toFixed(2)),
//       onTimeArrivalRate:
//         shiftsWithOvertime.length > 0
//           ? parseFloat(((onTimeArrivalCount / shiftsWithOvertime.length) * 100).toFixed(2))
//           : 0,
//       onTimeDepartureRate:
//         shiftsWithOvertime.length > 0
//           ? parseFloat(((onTimeDepartureCount / shiftsWithOvertime.length) * 100).toFixed(2))
//           : 0,
//       averageTimelinessScore:
//         shiftsWithOvertime.length > 0
//           ? parseFloat(
//               (
//                 shiftsWithOvertime.reduce((total, shift) => total + shift.timelinessScore, 0) /
//                 shiftsWithOvertime.length
//               ).toFixed(2),
//             )
//           : 0,
//       weeklyBreakdown,
//       totalRegularEarningsFormatted: formatCurrency(totalRegularEarnings),
//       totalOvertimeEarningsFormatted: formatCurrency(totalOvertimeEarnings),
//       totalHolidayEarningsFormatted: formatCurrency(totalHolidayEarnings),
//       totalEarningsFormatted: formatCurrency(totalEarnings),
//     },
//     insights,
//     calculationBreakdown,
//     payrollStatus: {
//       totalEarnings: totalEarnings,
//       totalEarningsFormatted: formatCurrency(totalEarnings),
//       totalPaidAmount: totalPaidAmount,
//       totalPaidAmountFormatted: totalPaidAmountFormatted,
//       remainingGrossPay: parseFloat(remainingGrossPay.toFixed(2)),
//       remainingGrossPayFormatted: remainingGrossPayFormatted,
//       isFullyPaid: isFullyPaid,
//       previousPayments: payDateDetails.payroll || [],
//     },
//     timezone: {
//       branchTimezone,
//       branchCurrentTime: convertUTCToBranchTimezone(new Date(), branchTimezone).toISOString(),
//     },
//   };
// }

// // Original controller function for API endpoint (kept for backward compatibility)
// export const employeePayCylce = async (req: Request, res: Response): Promise<void> => {
//   // const { selectedPayDateId, employeeId } = req.params;

//   const employeeId = safeParam(req.params['employeeId']);
//   const selectedPayDateId = safeParam(req.params['selectedPayDateId']);

//   if (!employeeId) {
//     res.status(400).json({
//       success: false,
//       error: 'Employee ID is required',
//     });
//     return;
//   }
//   if (!selectedPayDateId) {
//     res.status(400).json({
//       success: false,
//       error: 'Pay Date ID is required',
//     });
//     return;
//   }
//   const identifier = { employeeId };
//   try {
//     const data = await getEmployeePayCycleData(identifier, selectedPayDateId);

//     res.status(200).json({
//       success: true,
//       message: 'Actual Shifts PayDates retrieved successfully',
//       data: data,
//     });
//   } catch (error) {
//     console.error('\n==============================');
//     console.error('[employeePayCylce] FATAL ERROR');
//     console.error('==============================');
//     console.error('[employeePayCylce] Params:', {
//       selectedPayDateId,
//       employeeId,
//     });

//     console.error(
//       '[employeePayCylce] Error message:',
//       error instanceof Error ? error.message : 'Unknown error',
//     );
//     console.error(
//       '[employeePayCylce] Error stack:',
//       error instanceof Error ? error.stack : undefined,
//     );

//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       details: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

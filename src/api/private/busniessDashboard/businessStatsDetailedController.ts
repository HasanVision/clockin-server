// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { CurrencyInfo, formatCurrencyAmount } from './currency/currency.util';
// import {
//   calculateOvertimeForShift,
//   getActualWorkedHoursForShift,
//   getDateKey,
//   getExpectedScheduledMinutes,
//   getHourlyRateFromShiftPayData,
//   getISOWeekNumber,
//   money,
//   toHours,
// } from './businessStats.controller';

// type BusinessStatsQuery = {
//   startDate?: string;
//   endDate?: string;
//   branchId?: string;
//   employeeId?: string;
// };

// const LATE_GRACE_PERIOD_MINUTES = 3;

// // Copy all the helper functions from your original controller (getMinutesBetween, toHours, money, getDateKey, calculateHourlyRateFromSalary, getExpectedScheduledMinutes, getActualWorkedHoursForShift, calculateOvertimeForShift, getHourlyRateFromShiftPayData, getISOWeekNumber)

// export async function businessStatsDetailedController(req: Request, res: Response): Promise<void> {
//   const prisma = await getPrisma();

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
//       res.status(401).json({ success: false, message: 'Unauthorized' });
//       return;
//     }

//     // Fetch managed branches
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

//     if (branchIds.length === 0) {
//       res.status(200).json({
//         success: true,
//         message: 'No branches found.',
//         data: null,
//       });
//       return;
//     }

//     // Get currency config
//     let currencyConfig: CurrencyInfo | null = null;
//     let businessCurrencyCode = 'USD';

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

//     const formatCurrency = (amount: number): string => {
//       return formatCurrencyAmount(amount, currencyConfig);
//     };

//     // Fetch employees, shifts, and attendance actions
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
//           byBranch: [],
//           byEmployee: [],
//           byDay: [],
//         },
//       });
//       return;
//     }

//     // Calculate expected scheduled minutes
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

//     // Initialize maps for detailed data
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

//     // Initialize employee map
//     for (const employee of employees) {
//       const expectedMinutes = expectedScheduledMinutesByEmployee.get(employee.id) || 0;
//       byEmployeeMap.set(employee.id, {
//         employeeId: employee.id,
//         employeeName: employee.profile.profileName,
//         branchId: employee.branchId,
//         shiftCount: 0,
//         workedMinutes: 0,
//         scheduledMinutes: expectedMinutes,
//         actualScheduledMinutes: 0,
//         lateMinutes: 0,
//         lateShifts: 0,
//         laborCost: 0,
//         baseWages: 0,
//         overtimePremium: 0,
//       });
//     }

//     // Helper functions (same as original)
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

//     // Group shifts for calculations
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

//     // Sort shifts within each day
//     for (const [employeeId, dateMap] of shiftsByEmployeeAndDate) {
//       for (const [dateKey, shiftsList] of dateMap) {
//         shiftsList.sort(
//           (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//         );
//       }
//     }

//     // Group shifts by week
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

//     // Calculate weekly cumulative hours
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

//     // Process shifts and populate maps
//     for (const shift of shifts) {
//       const hourlyRate = getHourlyRateFromShiftPayData(shift.payData);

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

//       // Update branch map
//       const branchStats = byBranchMap.get(shift.employee.branchId);
//       if (branchStats) {
//         branchStats.shiftCount++;
//         branchStats.workedMinutes += workedMinutesInRange;
//         branchStats.actualScheduledMinutes += scheduledMinutesInRange;
//         branchStats.lateMinutes += lateMinutesInRange;
//         branchStats.laborCost += shiftLaborCost;
//         branchStats.baseWages += baseWages;
//         branchStats.overtimePremium += overtimePremium;
//         if (lateMinutesInRange > 0) branchStats.lateShifts++;
//       }

//       // Update employee map
//       const employeeStats = byEmployeeMap.get(shift.employeeId);
//       if (employeeStats) {
//         employeeStats.shiftCount++;
//         employeeStats.workedMinutes += workedMinutesInRange;
//         employeeStats.actualScheduledMinutes += scheduledMinutesInRange;
//         employeeStats.lateMinutes += lateMinutesInRange;
//         employeeStats.laborCost += shiftLaborCost;
//         employeeStats.baseWages += baseWages;
//         employeeStats.overtimePremium += overtimePremium;
//         if (lateMinutesInRange > 0) employeeStats.lateShifts++;
//       }

//       // Update day map
//       const dayStats = byDayMap.get(dateKey);
//       if (dayStats) {
//         dayStats.shiftCount++;
//         dayStats.workedMinutes += workedMinutesInRange;
//         dayStats.scheduledMinutes += scheduledMinutesInRange;
//         dayStats.laborCost += shiftLaborCost;
//         dayStats.baseWages += baseWages;
//         dayStats.overtimePremium += overtimePremium;
//         dayStats.lateMinutes += lateMinutesInRange;
//       } else {
//         byDayMap.set(dateKey, {
//           date: dateKey,
//           workedMinutes: workedMinutesInRange,
//           scheduledMinutes: scheduledMinutesInRange,
//           laborCost: shiftLaborCost,
//           baseWages: baseWages,
//           overtimePremium: overtimePremium,
//           lateMinutes: lateMinutesInRange,
//           shiftCount: 1,
//         });
//       }
//     }

//     // Add scheduled minutes to branch map
//     for (const employee of employees) {
//       const expectedMinutes = expectedScheduledMinutesByEmployee.get(employee.id) || 0;
//       const branch = byBranchMap.get(employee.branchId);
//       if (branch) {
//         branch.scheduledMinutes += expectedMinutes;
//       }
//     }

//     // Format response
//     const response = {
//       success: true,
//       message: 'Business statistics details retrieved successfully.',
//       data: {
//         filters: {
//           startDate: rangeStart,
//           endDate: rangeEnd,
//           branchId: branchId ?? 'all',
//           employeeId: employeeId ?? 'all',
//         },
//         currency: {
//           code: businessCurrencyCode,
//           config: currencyConfig,
//         },
//         byBranch: Array.from(byBranchMap.values()).map((item) => ({
//           branchId: item.branchId,
//           branchName: item.branchName,
//           employeeCount: item.employeeCount,
//           shiftCount: item.shiftCount,
//           workedMinutes: item.workedMinutes,
//           scheduledMinutes: item.scheduledMinutes,
//           actualScheduledMinutes: item.actualScheduledMinutes,
//           lateMinutes: item.lateMinutes,
//           lateShifts: item.lateShifts,
//           laborCost: money(item.laborCost),
//           laborCostFormatted: formatCurrency(item.laborCost),
//           baseWages: money(item.baseWages),
//           baseWagesFormatted: formatCurrency(item.baseWages),
//           overtimePremium: money(item.overtimePremium),
//           overtimePremiumFormatted: formatCurrency(item.overtimePremium),
//           workedHours: toHours(item.workedMinutes),
//           scheduledHours: toHours(item.scheduledMinutes),
//           attendanceRate:
//             item.scheduledMinutes > 0
//               ? Number(Math.min(100, (item.workedMinutes / item.scheduledMinutes) * 100).toFixed(2))
//               : 0,
//         })),
//         byEmployee: Array.from(byEmployeeMap.values()).map((item) => ({
//           employeeId: item.employeeId,
//           employeeName: item.employeeName,
//           branchId: item.branchId,
//           shiftCount: item.shiftCount,
//           workedMinutes: item.workedMinutes,
//           scheduledMinutes: item.scheduledMinutes,
//           actualScheduledMinutes: item.actualScheduledMinutes,
//           lateMinutes: item.lateMinutes,
//           lateShifts: item.lateShifts,
//           laborCost: money(item.laborCost),
//           laborCostFormatted: formatCurrency(item.laborCost),
//           baseWages: money(item.baseWages),
//           baseWagesFormatted: formatCurrency(item.baseWages),
//           overtimePremium: money(item.overtimePremium),
//           overtimePremiumFormatted: formatCurrency(item.overtimePremium),
//           workedHours: toHours(item.workedMinutes),
//           scheduledHours: toHours(item.scheduledMinutes),
//           averageLateMinutes:
//             item.lateShifts > 0 ? Math.round(item.lateMinutes / item.lateShifts) : 0,
//           attendanceRate:
//             item.scheduledMinutes > 0
//               ? Number(Math.min(100, (item.workedMinutes / item.scheduledMinutes) * 100).toFixed(2))
//               : 0,
//         })),
//         byDay: Array.from(byDayMap.values())
//           .sort((a, b) => a.date.localeCompare(b.date))
//           .map((item) => ({
//             date: item.date,
//             workedMinutes: item.workedMinutes,
//             scheduledMinutes: item.scheduledMinutes,
//             laborCost: money(item.laborCost),
//             laborCostFormatted: formatCurrency(item.laborCost),
//             baseWages: money(item.baseWages),
//             baseWagesFormatted: formatCurrency(item.baseWages),
//             overtimePremium: money(item.overtimePremium),
//             overtimePremiumFormatted: formatCurrency(item.overtimePremium),
//             lateMinutes: item.lateMinutes,
//             shiftCount: item.shiftCount,
//             workedHours: toHours(item.workedMinutes),
//           })),
//       },
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     const duration = Date.now() - startTime;
//     console.error('\n' + '='.repeat(80));
//     console.error('❌ [businessStatsDetailedController] ERROR OCCURRED');
//     console.error('='.repeat(80));
//     console.error(`⏱️  Failed after ${duration}ms (${(duration / 1000).toFixed(2)}s)`);
//     console.error(`🔥 Error Message: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     console.error('='.repeat(80) + '\n');

//     res.status(500).json({
//       success: false,
//       message: 'Failed to retrieve business statistics details.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// }

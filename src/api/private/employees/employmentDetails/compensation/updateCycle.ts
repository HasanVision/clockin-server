// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { CompensationCycle, WageSystem } from '@prisma/client';
// import { generatePayDates } from './generatePayDates';

// import { EmployeeDataUtil } from '../getData/getEmployeeData';
// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { safeParam } from '../../../../express-helpers';

// export const updateCycle: RequestHandler = async (req, res) => {
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   // const employeeId = req.params['employeeId'];
//   const employeeId = safeParam(req.params['employeeId']);

//   const payload = req.body;
//   const locale = req.locale as Locale;

//   if (!employeeId) {
//     console.error('[UpdateCycle] ❌ Missing employeeId');
//     res.status(400).json({ error: 'Employee ID is required' });
//     return;
//   }

//   try {
//     const {
//       WageSystem: newSystem,
//       compensationCycle: newCycle,
//       hourlyWage,
//       totalWeeklyHours,
//       monthlySalaray,

//       effectiveDate,
//       changeType = 'UPDATE',
//       notes,
//     } = payload;

//     if (!newSystem) {
//       console.error('[UpdateCycle] ❌ Missing required fields: newSystem');
//       res.status(400).json({
//         error: 'newSystem and reason are required',
//       });
//       return;
//     }

//     if (
//       newCycle !== null &&
//       newCycle !== undefined &&
//       !Object.values(CompensationCycle).includes(newCycle)
//     ) {
//       console.error('[UpdateCycle] ❌ Invalid compensation cycle:', {
//         providedCycle: newCycle,
//         validCycles: Object.values(CompensationCycle),
//       });
//       res.status(400).json({ error: 'Invalid compensation cycle' });
//       return;
//     }

//     if (!Object.values(WageSystem).includes(newSystem)) {
//       console.error('[UpdateCycle] ❌ Invalid wage system:', {
//         providedSystem: newSystem,
//         validSystems: Object.values(WageSystem),
//       });
//       res.status(400).json({ error: 'Invalid wage system' });
//       return;
//     }

//     const employee = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       include: {
//         branch: {
//           include: {
//             timezone: true,
//             business: true,
//           },
//         },
//       },
//     });

//     if (!employee) {
//       console.error('[UpdateCycle] ❌ Employee not found:', employeeId);
//       res.status(404).json({ error: 'Employee not found' });
//       return;
//     }

//     const branchTimezone = employee.branch.timezone?.name;

//     const matchingSchedule = await prisma.paySchedule.findFirst({
//       where: {
//         compensationCycle: newCycle,
//         branchId: employee.branchId,
//       },
//     });

//     if (!matchingSchedule) {
//       console.error('[UpdateCycle] ❌ No matching PaySchedule found:', {
//         compensationCycle: newCycle,
//         branchId: employee.branchId,
//         availableSchedules: await prisma.paySchedule.findMany({
//           where: { branchId: employee.branchId },
//           select: { id: true, compensationCycle: true },
//         }),
//       });
//       res.status(404).json({ error: 'Matching PaySchedule not found' });
//       return;
//     }

//     const getEmploymentTypeData = await prisma.employeeEmploymentType.findFirst({
//       where: { employeeId },
//     });

//     if (!getEmploymentTypeData) {
//       console.warn('[UpdateCycle] ⚠️ Employment type not set for employee:', {
//         employeeId,
//         message: 'please set employment type first',
//       });
//       res.json({
//         success: true,
//         data: null,
//         message: 'please set employment type first',
//       });
//       return;
//     }

//     const currentPayData = await prisma.employeePayData.findFirst({
//       where: {
//         employeeId,
//         status: 'CURRENT',
//       },
//       include: {
//         employeePayDataHistory: {
//           where: { canceledOn: null },
//           orderBy: { changedAt: 'desc' },
//           take: 1,
//         },
//       },
//     });

//     // Calculate hourly wage for both SALARY and HOURLY systems
//     let calculatedHourlyWage: number | null = null;

//     if (newSystem === 'SALARY' && monthlySalaray && totalWeeklyHours) {
//       const branchWorkWeek = await prisma.branchWeekend.findMany({
//         where: {
//           branchId: employee.branchId,
//           isWeekend: true, // ADD THIS LINE - only get actual weekend days
//         },
//         select: { weekDay: true },
//       });

//       const weekendDayNames = branchWorkWeek.map((weekend) => weekend.weekDay.name.toUpperCase());

//       const weekDays = [
//         'MONDAY',
//         'TUESDAY',
//         'WEDNESDAY',
//         'THURSDAY',
//         'FRIDAY',
//         'SATURDAY',
//         'SUNDAY',
//       ];
//       let workingDaysPerWeek = weekDays.filter((day) => !weekendDayNames.includes(day)).length;

//       // Handle edge cases
//       if (workingDaysPerWeek === 0) {
//         console.warn('[UpdateCycle] No working days configured, using default 5-day week');
//         workingDaysPerWeek = 5; // Fallback to standard 5-day week
//       }

//       // Calculate average working days per month based on actual work week
//       const averageWorkingDaysPerMonth = calculateWorkingDaysPerMonth(workingDaysPerWeek);
//       const dailyHours = totalWeeklyHours / workingDaysPerWeek;
//       const averageWorkingHoursPerMonth = dailyHours * averageWorkingDaysPerMonth;

//       calculatedHourlyWage = monthlySalaray / averageWorkingHoursPerMonth;
//       calculatedHourlyWage = Math.round(calculatedHourlyWage * 100) / 100;
//     } else if (newSystem === 'HOURLY' && hourlyWage) {
//       calculatedHourlyWage = hourlyWage;
//     }

//     const [updatedEmployee, , , newPayData] = await prisma.$transaction([
//       prisma.employee.update({
//         where: { id: employeeId },
//         data: {
//           paySchedule: {
//             connect: { id: matchingSchedule.id },
//           },
//         },
//         include: {
//           paySchedule: true,
//         },
//       }),

//       prisma.employeePayData.updateMany({
//         where: { employeeId, status: 'CURRENT' },
//         data: { status: 'HISTORICAL', canceledOn: new Date() },
//       }),

//       prisma.payDate.updateMany({
//         where: { employeeId, isActive: true, status: 'FUTURE' },
//         data: { isActive: false },
//       }),

//       prisma.employeePayData.create({
//         data: {
//           employeeId,
//           hourlyWage: calculatedHourlyWage,
//           initialWeeklyHours: totalWeeklyHours,
//           wageSystem: newSystem,
//           monthlySalaray: newSystem === 'SALARY' ? monthlySalaray : null,
//           Currency: employee.branch.business.currencyCode,
//           status: 'CURRENT',
//         },
//       }),
//     ]);

//     await prisma.employeePayDataHistory.updateMany({
//       where: { employeeId, canceledOn: null },
//       data: { canceledOn: new Date() },
//     });

//     await prisma.employeePayDataHistory.create({
//       data: {
//         payDataId: newPayData.id,
//         employeeId,
//         newCycle: newSystem === 'MONTHLY' ? null : newCycle,
//         wageSystem: newSystem,
//         changedBy: userId,

//         newPayScheduleId: matchingSchedule.id,

//         hourlyWage: calculatedHourlyWage,
//         monthlySalary: newSystem === 'SALARY' ? monthlySalaray : null,
//         weeklyHours: totalWeeklyHours,
//         currency: employee.branch.business.currencyCode,
//         oldWageSystem: currentPayData?.wageSystem,

//         oldHourlyWage: currentPayData?.hourlyWage,
//         oldMonthlySalary: currentPayData?.monthlySalaray,
//         oldWeeklyHours: currentPayData?.initialWeeklyHours,
//         oldCurrency: currentPayData?.Currency,

//         effectiveDate: effectiveDate ? new Date(effectiveDate) : new Date(),
//         changeType: changeType,
//         notes: notes || `Compensation updated to ${newSystem} system`,
//       },
//     });

//     if (!updatedEmployee.paySchedule) {
//       console.error('[UpdateCycle] ❌ No pay schedule found for employee');
//       res.status(500).json({
//         error: 'No pay schedule configured for this employee',
//       });
//       return;
//     }

//     const branchWeekends = await prisma.branchWeekend.findMany({
//       where: { branchId: employee.branchId },
//       select: {
//         isWeekend: true,
//         weekDay: {
//           select: {
//             id: true,
//             name: true,
//           },
//         },
//       },
//     });
//     await generatePayDates(
//       employeeId,
//       updatedEmployee.paySchedule,
//       newPayData.id,
//       branchWeekends,
//       newSystem,
//       employee.branchId,
//     );

//     const newPayDates = await prisma.payDate
//       .findMany({
//         where: {
//           employeeId,
//           isActive: true,
//           payDataId: newPayData.id,
//         },
//         orderBy: { endsOn: 'asc' },
//         select: {
//           id: true,
//           employeeId: true,
//           startsOn: true,
//           endsOn: true,

//           status: true,
//           isActive: true,
//         },
//       })
//       .then((dates) =>
//         dates.map((date) => ({
//           ...date,
//           startsOn: date.startsOn,
//           endsOn: date.endsOn,
//         })),
//       );

//     const currentPayDataAfterUpdate = await prisma.employeePayData.findFirst({
//       where: {
//         employeeId,
//         status: 'CURRENT',
//       },
//       select: {
//         wageSystem: true,
//         hourlyWage: true,
//         monthlySalaray: true,
//         initialWeeklyHours: true,
//         Currency: true,
//         status: true,
//       },
//     });

//     const payData = await EmployeeDataUtil.employeePayData(employeeId, locale);
//     const payDates = await EmployeeDataUtil.employeePayData(employeeId, locale);

//     const response = {
//       payData: payData,
//       payDates: payDates,
//     };

//     res.json(response);
//   } catch (error) {
//     console.error('🔥 [UpdateCycle] ===== ERROR =====');
//     console.error('❌ Error occurred:', error);

//     if (error instanceof Error) {
//       console.error('📝 Error details:', {
//         name: error.name,
//         message: error.message,
//         stack: error.stack,
//       });
//     } else {
//       console.error('📝 Unknown error type:', typeof error, error);
//     }

//     console.error('📋 Request context:', {
//       userId,
//       employeeId,
//       payload,
//       timestamp: new Date().toISOString(),
//     });

//     res.status(500).json({
//       error: 'Failed to update compensation cycle',
//       details: error instanceof Error ? error.message : String(error),
//       timestamp: new Date().toISOString(),
//     });
//   }
// };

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
//         console.warn(
//           `⚠️ Unexpected working days per week: ${workingDaysPerWeek}, defaulting to 21.67 (5-day week)`,
//         );
//         return 21.67;
//     }
//   })();

//   return result;
// }

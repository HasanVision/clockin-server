// import { getPrisma } from 'src/db/prisma.service';
// import {
//   formatValidationResults,
//   validatePayPeriodsLocalized,
// } from '../employees/employmentDetails/compensation/validate/payPeriodValidation.util';
// import { Locale } from '../components/notifications/getProcessor/shift-attendance.generator';
// import { ValidationResponse, WageSystem } from '../../../zod';

// export class ModalityUtil {
//   static async getEmployedProfile(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employeedInfo = await prisma.employee.findUnique({
//         where: { profileId },
//         select: {
//           createdAt: true,
//           position: true,
//           department: true,
//           employmentNo: true,

//           jobTitle: true,
//           workEmail: true,
//           workPhone: true,
//           extension: true,
//           profile: true,
//         },
//       });

//       return employeedInfo;
//     } catch (error: any) {
//       console.error('❌ Error in employeedInfo:', error);
//       throw new Error(`Failed to fetch branch employeedInfo: ${error.message}`);
//     }
//   }

//   static async getModalityShiftNotiSettings(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const settings = await prisma.profileShiftNotificationSettings.findUnique({
//         where: { profileId },
//         select: {
//           id: true,
//           profileId: true,
//           workRemindersEnabled: true,
//           shiftStartReminderEnabled: true,
//           shiftEndReminderEnabled: true,
//           breakStartReminderEnabled: true,
//           breakEndReminderEnabled: true,

//           vibrateEnabled: true,
//           soundEnabled: true,
//         },
//       });

//       return settings;
//     } catch (error: any) {
//       console.error('❌ Error in employeedInfo:', error);
//       throw new Error(`Failed to fetch branch employeedInfo: ${error.message}`);
//     }
//   }

//   static async getEmployedBranch(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employeeWithBranch = await prisma.employee.findUnique({
//         where: { profileId },
//         select: {
//           branch: {
//             select: {
//               name: true,
//               description: true,
//               phone: true,
//               email: true,
//               website: true,
//               business: {
//                 select: {
//                   currency: true,
//                   currencyCode: true,
//                   currencyLockedAt: true,
//                 },
//               },
//               OvertimeRule: {
//                 select: {
//                   weeklyThresholdHours: true,
//                   dailyThresholdHours: true,
//                   doubleTimeDailyHours: true,
//                   overtimeMultiplier: true,
//                   doubleTimeMultiplier: true,
//                   holidayMultiplier: true,
//                 },
//                 take: 1,
//               },
//               BranchWeekend: {
//                 where: { isWeekend: true },
//                 select: {
//                   dayName: true,
//                 },
//               },
//               BranchHoliday: {
//                 select: {
//                   date: true,
//                   name: true,
//                 },
//               },
//               branchaddress: {
//                 where: { isActive: true, isPrimary: true },
//                 take: 1,
//               },
//             },
//           },
//         },
//       });

//       const branch = employeeWithBranch?.branch;
//       if (!branch) {
//         return null;
//       }
//       const transformedBranch = {
//         name: branch.name,
//         description: branch.description,
//         phone: branch.phone,
//         email: branch.email,
//         website: branch.website,
//         // Extract first overtime rule (or null)
//         OvertimeRule: branch.OvertimeRule?.[0] || null,
//         // BranchWeekend is already an array of objects - keep as is
//         BranchWeekend: branch.BranchWeekend || [],
//         // BranchHoliday is already an array - keep as is
//         BranchHoliday: branch.BranchHoliday || [],
//         // Extract single address object (not array)
//         branchaddress: branch.branchaddress?.[0] || null,
//         businessCurrency: branch.business.currency,
//         businessCurrencyCode: branch.business.currencyCode,
//         currencyLockedAt: branch.business.currencyLockedAt,
//       };

//       return transformedBranch;
//     } catch (error: any) {
//       throw new Error(`Failed to get employee branch: ${error.message}`);
//     }
//   }
//   static async getEmployedEmploymentStatus(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employmentStatus = await prisma.employee.findUnique({
//         where: { profileId },
//         select: {
//           EmployeeEmploymentStatus: {
//             // where: { isActive: true },
//             select: {
//               employmentStatus: { select: { status: true, description: true } },
//             },
//           },
//         },
//       });
//       const statuses = employmentStatus?.EmployeeEmploymentStatus[0].employmentStatus;
//       return statuses;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }
//   static async getEmployedEmploymentType(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employmentType = await prisma.employee.findUnique({
//         where: { profileId },
//         select: {
//           EmployeeEmploymentType: {
//             select: {
//               startOn: true,
//               employmentType: true,
//               endBy: true,
//               isActive: true,
//             },
//           },
//         },
//       });
//       return employmentType?.EmployeeEmploymentType[0] || null;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }

//   static async getEmployedShiftTemplate(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employedShift = await prisma.employee.findFirst({
//         where: { profileId },
//         select: {
//           EmployeeShiftTemplate: {
//             where: { isActive: true },
//             select: {
//               EmployeeShiftLocationSettings: true,
//               isActive: true,
//               shiftTemplate: {
//                 select: {
//                   shiftName: true,
//                   description: true,
//                   shiftTemplatedays: {
//                     where: { isActive: true },
//                     select: {
//                       weekday: { select: { id: true, name: true } },
//                       startTime: true,
//                       endTime: true,
//                       shiftTemplateBreaks: {
//                         select: { name: true, startTime: true, endTime: true },
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//             take: 1,
//           },
//         },
//       });

//       const shiftTemplate = employedShift?.EmployeeShiftTemplate[0];
//       if (!shiftTemplate) return null;

//       // Create a map of weekday IDs to location types
//       const locationMap = new Map();
//       shiftTemplate.EmployeeShiftLocationSettings.forEach((location) => {
//         locationMap.set(location.weekDayId, location.settingsLocationType);
//       });

//       const formattedResponse = {
//         isActive: shiftTemplate.isActive,
//         shiftTemplate: {
//           shiftName: shiftTemplate.shiftTemplate.shiftName,
//           description: shiftTemplate.shiftTemplate.description,
//           shiftTemplatedays: shiftTemplate.shiftTemplate.shiftTemplatedays.map((day) => ({
//             weekday: day.weekday,
//             startTime: day.startTime,
//             endTime: day.endTime,
//             locationType: locationMap.get(day.weekday.id) || 'REMOTE', // Default to REMOTE if not found
//             shiftTemplateBreaks: day.shiftTemplateBreaks,
//           })),
//         },
//       };

//       return formattedResponse;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }

//   static async getEmployedPayDates(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employedPaySchedule = await prisma.employee.findFirst({
//         where: { profileId },
//         select: {
//           payDates: {
//             select: {
//               id: true,
//               isActive: true,
//               startsOn: true,
//               endsOn: true,
//             },
//             orderBy: { endsOn: 'asc' },
//           },
//         },
//       });
//       return employedPaySchedule?.payDates || null;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }

//   static async getEmployedPayData(profileId: string) {
//     try {
//       const prisma = await getPrisma();
//       const employedPayData = await prisma.employee.findFirst({
//         where: { profileId },
//         select: {
//           payData: {
//             select: {
//               status: true,
//               hourlyWage: true,
//               initialWeeklyHours: true,
//               wageSystem: true,
//               Currency: true,
//               monthlySalaray: true,
//             },
//           },
//         },
//       });
//       return employedPayData?.payData[0] || null;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }

//   static async validatePayPeriodsUtil(
//     profileId: string,
//     locale: Locale = 'en',
//   ): Promise<ValidationResponse> {
//     try {
//       const prisma = await getPrisma();
//       const employee = await prisma.employee.findUnique({
//         where: { profileId },
//         select: {
//           id: true,
//           payDates: {
//             orderBy: { endsOn: 'asc' },
//             select: {
//               startsOn: true,
//               endsOn: true,

//               status: true,
//             },
//           },
//           payData: {
//             select: { wageSystem: true },
//           },
//         },
//       });

//       if (!employee) {
//         return {
//           success: false,
//           data: {
//             valid: false,
//             issueCount: 1,
//             summary: 'Employee not found',
//             issues: [
//               {
//                 type: 'DATE_ORDER',
//                 message: 'Employee not found',
//                 period: 'N/A',
//                 details: {},
//               },
//             ],
//             severity: 'ERROR',
//             employeeId: null,
//             periodCount: 0,
//             dateRange: {
//               start: new Date().toISOString(),
//               end: new Date().toISOString(),
//               durationDays: 0,
//             },
//           },
//           metadata: {
//             validatedAt: new Date().toISOString(),
//             wageSystem: 'SALARY' as WageSystem,
//             activePeriods: 0,
//           },
//         };
//       }

//       if (!employee.payDates || employee.payDates.length === 0) {
//         return {
//           success: false,
//           data: {
//             valid: false,
//             issueCount: 1,
//             summary: 'No active pay periods found',
//             issues: [
//               {
//                 type: 'DATE_ORDER',
//                 message: 'No active pay periods found for employee',
//                 period: 'N/A',
//                 details: {},
//               },
//             ],
//             severity: 'ERROR',
//             employeeId: employee.id,
//             periodCount: 0,
//             dateRange: {
//               start: new Date().toISOString(),
//               end: new Date().toISOString(),
//               durationDays: 0,
//             },
//           },
//           metadata: {
//             validatedAt: new Date().toISOString(),
//             wageSystem: 'SALARY' as WageSystem,
//             activePeriods: 0,
//           },
//         };
//       }

//       const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//       const effectiveLocale = supportedLocales.includes(locale as Locale)
//         ? (locale as Locale)
//         : 'en';

//       const wageSystem = employee.payData[0]?.wageSystem || 'SALARY';
//       const payPeriods = employee.payDates;

//       const startDate = payPeriods.reduce(
//         (earliest, period) => (period.startsOn < earliest ? period.startsOn : earliest),
//         payPeriods[0].startsOn,
//       );

//       const endsOn = payPeriods.reduce(
//         (latest, period) => (period.endsOn > latest ? period.endsOn : latest),
//         payPeriods[0].endsOn,
//       );

//       const validationResult = validatePayPeriodsLocalized(
//         payPeriods,
//         startDate,
//         endsOn,
//         wageSystem as 'SALARY' | 'HOURLY',
//         effectiveLocale,
//       );

//       const formattedResults = formatValidationResults(validationResult, effectiveLocale);

//       return {
//         success: true,
//         data: {
//           ...formattedResults,
//           employeeId: employee.id,
//           periodCount: payPeriods.length,
//           dateRange: {
//             start: startDate.toISOString(),
//             end: endsOn.toISOString(),
//             durationDays: Math.floor(
//               (endsOn.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
//             ),
//           },
//         },
//         metadata: {
//           validatedAt: new Date().toISOString(),
//           wageSystem: wageSystem as WageSystem,
//           activePeriods: payPeriods.length,
//         },
//       };
//     } catch (error) {
//       console.error('Employee pay period validation error:', error);
//       return {
//         success: false,
//         data: {
//           valid: false,
//           issueCount: 1,
//           summary: 'Internal validation error',
//           issues: [
//             {
//               type: 'DATE_ORDER',
//               message: 'Internal server error during validation',
//               period: 'N/A',
//               details: {},
//             },
//           ],
//           severity: 'ERROR',
//           periodCount: 0,
//           dateRange: {
//             start: new Date().toISOString(),
//             end: new Date().toISOString(),
//             durationDays: 0,
//           },
//         },
//         metadata: {
//           validatedAt: new Date().toISOString(),
//           wageSystem: 'SALARY' as WageSystem,
//           activePeriods: 0,
//         },
//       };
//     }
//   }
// }

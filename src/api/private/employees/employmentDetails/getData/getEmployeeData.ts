// import { getPrisma } from 'src/db/prisma.service';
// import {
//   formatValidationResults,
//   validatePayPeriodsLocalized,
// } from '../compensation/validate/payPeriodValidation.util';

// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { PayPeriodValidationMessageGenerator } from '../compensation/validate/pay-period-validation.generator';
// import { formatCurrencyAmount } from '../../../busniessDashboard/currency/currency.util';
// import {
//   EmployeeProfile,
//   ValidationData,
//   ValidationResponse,
//   WageSystem,
// } from '../../../../../zod';

// export class EmployeeDataUtil {
//   static async employeeBasic(employeeId: string) {
//     const prisma = await getPrisma();
//     try {
//       const employeedInfo = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           id: true,
//           createdAt: true,
//           position: true,
//           department: true,
//           employmentNo: true,
//           jobTitle: true,
//           workEmail: true,
//           workPhone: true,
//           extension: true,
//           isActive: true,
//         },
//       });

//       if (!employeedInfo) {
//         return null;
//       }

//       return employeedInfo;
//     } catch (error: any) {
//       throw new Error(`Failed to fetch branch employeedInfo: ${error.message}`);
//     }
//   }

//   static async employeeProfile(employeeId: string) {
//     const prisma = await getPrisma();
//     try {
//       const employeeProfile = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           profile: {
//             select: {
//               id: true,
//               profileName: true,
//               emergencyContactName: true,
//               emergencyContactPhone: true,
//               emergencyContactRelation: true,
//               profileStatus: true,
//               profileRole: true,
//               profileImage: {
//                 where: { isActive: true },
//                 select: { url: true },
//                 take: 1,
//               },
//             },
//           },
//         },
//       });

//       if (!employeeProfile?.profile) {
//         return null;
//       }

//       const profile = employeeProfile.profile;

//       const profileData: EmployeeProfile = {
//         id: profile.id,
//         profileName: profile.profileName,
//         emergencyContactName: profile.emergencyContactName,
//         emergencyContactPhone: profile.emergencyContactPhone,
//         emergencyContactRelation: profile.emergencyContactRelation,
//         profileStatus: profile.profileStatus,
//         profileRole: profile.profileRole,
//         profileImage: profile.profileImage?.[0] || null,
//       };

//       return profileData;
//     } catch (error: any) {
//       throw new Error(`Failed to fetch employee profile: ${error.message}`);
//     }
//   }

//   static async employeeBranch(employeeId: string) {
//     const prisma = await getPrisma();
//     try {
//       const employeeWithBranch = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           branch: {
//             select: {
//               name: true,
//               description: true,
//               phone: true,
//               email: true,
//               website: true,
//               OvertimeRule: {
//                 where: { isActive: true },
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
//               branchaddress: { where: { isPrimary: true, isActive: true } },
//               BranchWeekend: {
//                 select: { dayName: true },
//               },
//               BranchHoliday: {
//                 select: { date: true, name: true },
//               },
//             },
//           },
//         },
//       });

//       const branch = employeeWithBranch?.branch;

//       if (!branch) {
//         return null;
//       }

//       const primaryAddress = branch.branchaddress?.[0] || null;

//       const result = {
//         ...branch,
//         OvertimeRule: branch.OvertimeRule[0] || null,
//         branchaddress: primaryAddress, // Return as single object, not array
//       };

//       return result;
//     } catch (error: any) {
//       throw new Error(`Failed to get employee branch: ${error.message}`);
//     }
//   }

//   static async employedEmploymentStatus(employeeId: string, isActive: boolean) {
//     const prisma = await getPrisma();
//     try {
//       const employmentStatus = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           EmployeeEmploymentStatus: {
//             where: { isActive: true },
//             select: {
//               employmentStatus: {
//                 select: { status: true, description: true },
//               },
//             },
//           },
//         },
//       });

//       const statuses = employmentStatus?.EmployeeEmploymentStatus?.[0]?.employmentStatus || null;

//       if (!statuses) {
//         return null;
//       }

//       return statuses;
//     } catch (error: any) {
//       throw new Error(`Failed to employedEmploymentStatus: ${error.message}`);
//     }
//   }

//   static async employeeEmploymentType(employeeId: string, isActive: boolean) {
//     const method = 'employeeEmploymentType';
//     const prisma = await getPrisma();
//     try {
//       const employmentType = await prisma.employee.findUnique({
//         where: { id: employeeId },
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

//       const result = employmentType?.EmployeeEmploymentType?.[0] || null;

//       if (!result) {
//         return null;
//       }

//       return result;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }
//   static async employeeShiftTemplate(employeeId: string, isActive: boolean) {
//     const prisma = await getPrisma();
//     try {
//       const employeeExists = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: { id: true, profileId: true },
//       });

//       if (!employeeExists) {
//         return null;
//       }

//       const shiftTemplatesCount = await prisma.employeeShiftTemplate.count({
//         where: {
//           employeeId: employeeId,
//           isActive: true,
//         },
//       });

//       if (shiftTemplatesCount === 0) {
//         return null;
//       }

//       const employedShift = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           EmployeeShiftTemplate: {
//             where: { isActive: true },
//             select: {
//               id: true,
//               isActive: true,
//               effectiveDate: true,
//               scheduleTypeEnum: true,
//               shiftTemplate: {
//                 select: {
//                   id: true,
//                   shiftName: true,
//                   description: true,
//                   shiftTemplatedays: {
//                     where: { isActive: true },
//                     select: {
//                       id: true,
//                       weekday: {
//                         select: {
//                           id: true,
//                           name: true,
//                         },
//                       },
//                       startTime: true,
//                       endTime: true,
//                       shiftTemplateBreaks: {
//                         select: {
//                           id: true,
//                           name: true,
//                           startTime: true,
//                           endTime: true,
//                         },
//                       },
//                     },
//                   },
//                 },
//               },
//               EmployeeShiftLocationSettings: {
//                 where: { isActive: true },
//                 include: { weekDay: true },
//               },
//             },
//             take: 1,
//           },
//         },
//       });

//       const shiftTemplate = employedShift?.EmployeeShiftTemplate?.[0] || null;
//       return shiftTemplate;
//     } catch (error: any) {
//       throw new Error(`Failed to fetch employee shift template: ${error.message}`);
//     }
//   }

//   static async employedPayDates(employeeId: string, isActive: boolean) {
//     const prisma = await getPrisma();
//     try {
//       const employedPaySchedule = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           payDates: {
//             where: { isActive: true },
//             select: {
//               id: true,
//               isActive: true,
//               startsOn: true,
//               endsOn: true,
//               canceledOn: true,
//               status: true,
//               payroll: { include: { deductions: true, bonuses: true } },
//             },
//             orderBy: { endsOn: 'asc' },
//           },
//         },
//       });

//       const payDates = employedPaySchedule?.payDates || null;

//       if (!payDates || payDates.length === 0) {
//         return payDates;
//       }

//       return payDates;
//     } catch (error: any) {
//       throw new Error(`Failed to bulk associate holidays: ${error.message}`);
//     }
//   }

//   static async employeePayData(employeeId: string, locale: Locale) {
//     const prisma = await getPrisma();
//     try {
//       const employeeData = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: {
//           id: true,
//           branchId: true,
//           branch: {
//             select: {
//               business: {
//                 select: {
//                   currencyCode: true,
//                   currency: {
//                     select: {
//                       code: true,
//                       symbol: true,
//                       name: true,
//                       precision: true,
//                       locale: true,
//                       isActive: true,
//                     },
//                   },
//                 },
//               },
//             },
//           },
//           payData: {
//             where: { status: 'CURRENT' },
//             select: {
//               status: true,
//               hourlyWage: true,
//               initialWeeklyHours: true,
//               wageSystem: true,
//               Currency: true, // This is an enum (CAD, RUB, USD, etc.)
//               monthlySalaray: true,
//             },
//           },
//           payDates: {
//             where: { isActive: true },
//             orderBy: { endsOn: 'asc' },
//             select: {
//               startsOn: true,
//               endsOn: true,
//               status: true,
//             },
//           },
//         },
//       });

//       if (!employeeData) {
//         return null;
//       }

//       const payData = employeeData.payData[0] || null;

//       if (!payData) {
//         return null;
//       }
//       const validation = await this.validateEmployeePayPeriodsUtil(
//         employeeId,
//         locale,
//         employeeData.payDates,
//         payData.wageSystem,
//       );

//       // Priority: Business currency > PayData currency
//       const businessCurrencyConfig = employeeData.branch?.business?.currency;
//       const payDataCurrencyEnum = payData.Currency;

//       // Get the full currency config for the selected currency
//       let selectedCurrencyConfig: {
//         code: string;
//         symbol: string;
//         name: string;
//         precision: number;
//         locale: string;
//         isActive: boolean;
//       } | null = businessCurrencyConfig || null;

//       // If no business currency, fetch the CurrencyConfig for the payData enum
//       if (!selectedCurrencyConfig && payDataCurrencyEnum) {
//         selectedCurrencyConfig = await prisma.currencyConfig.findUnique({
//           where: { code: payDataCurrencyEnum },
//           select: {
//             code: true,
//             symbol: true,
//             name: true,
//             precision: true,
//             locale: true,
//             isActive: true,
//           },
//         });
//       }

//       // Helper function to format currency using your existing formatter
//       const formatCurrency = (amount: number, currencyConfig: typeof selectedCurrencyConfig) => {
//         if (!currencyConfig) {
//           // Fallback for when no currency config is available
//           const fallbackSymbol =
//             payDataCurrencyEnum === 'USD'
//               ? '$'
//               : payDataCurrencyEnum === 'EUR'
//                 ? '€'
//                 : payDataCurrencyEnum === 'GBP'
//                   ? '£'
//                   : '$';
//           return `${fallbackSymbol}${amount.toFixed(2)}`;
//         }

//         const currencyInfo = {
//           code: currencyConfig.code,
//           symbol: currencyConfig.symbol,
//           name: currencyConfig.name,
//           precision: currencyConfig.precision,
//           locale: currencyConfig.locale,
//         };

//         return formatCurrencyAmount(amount, currencyInfo);
//       };

//       if (payData.wageSystem === 'SALARY' && payData.monthlySalaray && payData.initialWeeklyHours) {
//         const branchWorkWeek = await prisma.branchWeekend.findMany({
//           where: {
//             branchId: employeeData.branchId,
//             isWeekend: true,
//           },
//           select: {
//             weekDay: { select: { name: true } },
//           },
//         });

//         const weekendDayNames = branchWorkWeek.map((w) => w.weekDay.name.toUpperCase());

//         const weekDays = [
//           'MONDAY',
//           'TUESDAY',
//           'WEDNESDAY',
//           'THURSDAY',
//           'FRIDAY',
//           'SATURDAY',
//           'SUNDAY',
//         ];

//         let workingDaysPerWeek = weekDays.filter((day) => !weekendDayNames.includes(day)).length;

//         if (workingDaysPerWeek === 0) {
//           workingDaysPerWeek = 5;
//         }

//         const averageWorkingDaysPerMonth = (() => {
//           switch (workingDaysPerWeek) {
//             case 1:
//               return 4.33;
//             case 2:
//               return 8.67;
//             case 3:
//               return 13.0;
//             case 4:
//               return 17.33;
//             case 5:
//               return 21.67;
//             case 6:
//               return 26.0;
//             case 7:
//               return 30.42;
//             default:
//               return 21.67;
//           }
//         })();

//         const dailyHours = payData.initialWeeklyHours / workingDaysPerWeek;
//         const averageWorkingHoursPerMonth = dailyHours * averageWorkingDaysPerMonth;
//         const calculatedHourlyWage = payData.monthlySalaray / averageWorkingHoursPerMonth;
//         const roundedHourlyWage = Math.round(calculatedHourlyWage * 100) / 100;

//         const result = {
//           wageSystem: payData.wageSystem,
//           hourlyWage: roundedHourlyWage,
//           monthlySalary: payData.monthlySalaray,
//           initialWeeklyHours: payData.initialWeeklyHours,
//           status: payData.status,
//           currencyEnum: selectedCurrencyConfig?.code || payDataCurrencyEnum,
//           formattedHourlyWage: formatCurrency(roundedHourlyWage, selectedCurrencyConfig),
//           formattedMonthlySalary: formatCurrency(payData.monthlySalaray, selectedCurrencyConfig),
//           _calculationBreakdown: {
//             source: 'SALARY_CONVERTED',
//             monthlySalary: payData.monthlySalaray,
//             monthlySalaryFormatted: formatCurrency(payData.monthlySalaray, selectedCurrencyConfig),
//             weeklyHours: payData.initialWeeklyHours,
//             workingDaysPerWeek,
//             averageWorkingDaysPerMonth: averageWorkingDaysPerMonth.toFixed(2),
//             averageWorkingHoursPerMonth: averageWorkingHoursPerMonth.toFixed(2),
//             calculatedHourlyRate: roundedHourlyWage,
//             calculatedHourlyRateFormatted: formatCurrency(
//               roundedHourlyWage,
//               selectedCurrencyConfig,
//             ),
//             formula: `${formatCurrency(
//               payData.monthlySalaray,
//               selectedCurrencyConfig,
//             )} ÷ ${averageWorkingHoursPerMonth.toFixed(2)} hours = ${formatCurrency(
//               roundedHourlyWage,
//               selectedCurrencyConfig,
//             )}/hour`,
//             explanation: `Salary of ${formatCurrency(
//               payData.monthlySalaray,
//               selectedCurrencyConfig,
//             )} per month converted to hourly rate based on ${workingDaysPerWeek}-day work week (${averageWorkingHoursPerMonth.toFixed(
//               2,
//             )} avg hours/month)`,
//             validation,
//           },
//         };

//         return result;
//       }

//       if (payData.wageSystem === 'HOURLY' && payData.hourlyWage) {
//         const result = {
//           wageSystem: payData.wageSystem,
//           hourlyWage: payData.hourlyWage,
//           initialWeeklyHours: payData.initialWeeklyHours,
//           status: payData.status,
//           monthlySalary: null,
//           currencyEnum: selectedCurrencyConfig?.code || payDataCurrencyEnum,
//           formattedHourlyWage: formatCurrency(payData.hourlyWage, selectedCurrencyConfig),
//           _calculationBreakdown: {
//             source: 'HOURLY',
//             hourlyRate: payData.hourlyWage,
//             hourlyRateFormatted: formatCurrency(payData.hourlyWage, selectedCurrencyConfig),
//             explanation: `Direct hourly rate of ${formatCurrency(
//               payData.hourlyWage,
//               selectedCurrencyConfig,
//             )} per hour`,
//           },
//           validation,
//         };

//         return result;
//       }

//       // Include currency in the fallback return
//       return {
//         wageSystem: payData.wageSystem,
//         hourlyWage: payData.hourlyWage,
//         monthlySalary: payData.monthlySalaray,
//         initialWeeklyHours: payData.initialWeeklyHours,
//         status: payData.status,
//         formattedHourlyWage: payData.hourlyWage
//           ? formatCurrency(payData.hourlyWage, selectedCurrencyConfig)
//           : null,
//         formattedMonthlySalary: payData.monthlySalaray
//           ? formatCurrency(payData.monthlySalaray, selectedCurrencyConfig)
//           : null,
//         validation,
//       };
//     } catch (error: any) {
//       throw new Error(`Failed to fetch employee pay data: ${error.message}`);
//     }
//   }

//   static async validateEmployeePayPeriodsUtil(
//     employeeId: string,
//     locale: Locale,
//     existingPayDates?: any[],
//     existingWageSystem?: WageSystem,
//   ): Promise<ValidationResponse> {
//     const method = 'validateEmployeePayPeriodsUtil';
//     const prisma = await getPrisma();
//     try {
//       const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//       const effectiveLocale = supportedLocales.includes(locale) ? locale : 'en';
//       const useLocalization = !!locale && locale !== 'en';

//       let payDates = existingPayDates;
//       let wageSystem: 'SALARY' | 'HOURLY' = (existingWageSystem as 'SALARY' | 'HOURLY') || 'SALARY';
//       let employee: any = null;

//       // Only query database if we don't have the necessary data
//       if (!existingPayDates || !existingWageSystem) {
//         const employeeData = await prisma.employee.findUnique({
//           where: { id: employeeId },
//           select: {
//             id: true,
//             payDates: !existingPayDates
//               ? {
//                   where: { isActive: true },
//                   orderBy: { endsOn: 'asc' },
//                   select: {
//                     startsOn: true,
//                     endsOn: true,
//                     status: true,
//                   },
//                 }
//               : undefined,
//             payData: !existingWageSystem
//               ? {
//                   where: { status: 'CURRENT' },
//                   select: { wageSystem: true },
//                 }
//               : undefined,
//           },
//         });

//         if (!employeeData) {
//           // Return error response for employee not found
//           const responseData: ValidationData = {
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
//             employeeId,
//             periodCount: 0,
//             dateRange: {
//               start: new Date().toISOString(),
//               end: new Date().toISOString(),
//               durationDays: 0,
//             },
//           };

//           if (useLocalization) {
//             const messageGenerator = new PayPeriodValidationMessageGenerator();
//             const localizedSummary = messageGenerator.generateMessage(effectiveLocale, {
//               summary: true,
//               periodCount: 0,
//               issueCount: 1,
//             });

//             responseData.localizedSummary = localizedSummary;
//             responseData.localization = {
//               locale: effectiveLocale,
//               issues: [
//                 {
//                   title: localizedSummary.title,
//                   body: 'Employee not found',
//                   originalIndex: 0,
//                 },
//               ],
//             };
//           }

//           return {
//             success: false,
//             data: responseData,
//             metadata: {
//               validatedAt: new Date().toISOString(),
//               wageSystem: 'SALARY',
//               activePeriods: 0,
//               ...(useLocalization && { locale: effectiveLocale }),
//             },
//           };
//         }

//         employee = employeeData;
//         payDates = existingPayDates || employeeData.payDates || [];
//         wageSystem = existingWageSystem || employeeData.payData?.[0]?.wageSystem || 'SALARY';
//       }

//       // If no pay periods found
//       if (!payDates || payDates.length === 0) {
//         const responseData: ValidationData = {
//           valid: false,
//           issueCount: 1,
//           summary: 'No active pay periods found',
//           issues: [
//             {
//               type: 'DATE_ORDER',
//               message: 'No active pay periods found for employee',
//               period: 'N/A',
//               details: {},
//             },
//           ],
//           severity: 'ERROR',
//           employeeId,
//           periodCount: 0,
//           dateRange: {
//             start: new Date().toISOString(),
//             end: new Date().toISOString(),
//             durationDays: 0,
//           },
//         };

//         if (useLocalization) {
//           const messageGenerator = new PayPeriodValidationMessageGenerator();
//           const localizedSummary = messageGenerator.generateMessage(effectiveLocale, {
//             summary: true,
//             periodCount: 0,
//             issueCount: 1,
//           });

//           responseData.localizedSummary = localizedSummary;
//           responseData.localization = {
//             locale: effectiveLocale,
//             issues: [
//               {
//                 title: localizedSummary.title,
//                 body: 'No active pay periods found for employee',
//                 originalIndex: 0,
//               },
//             ],
//           };
//         }

//         return {
//           success: false,
//           data: responseData,
//           metadata: {
//             validatedAt: new Date().toISOString(),
//             wageSystem: wageSystem as WageSystem,
//             activePeriods: 0,
//             ...(useLocalization && { locale: effectiveLocale }),
//           },
//         };
//       }

//       // Calculate date range
//       const startDate = payDates.reduce(
//         (earliest, period) => (period.startsOn < earliest ? period.startsOn : earliest),
//         payDates[0].startsOn,
//       );

//       const endDate = payDates.reduce(
//         (latest, period) => (period.endsOn > latest ? period.endsOn : latest),
//         payDates[0].endsOn,
//       );

//       // Run validation
//       const validationResult = validatePayPeriodsLocalized(
//         payDates,
//         startDate,
//         endDate,
//         wageSystem as 'SALARY' | 'HOURLY',
//         effectiveLocale,
//       );

//       const formattedResults = formatValidationResults(validationResult, effectiveLocale);

//       const responseData: ValidationData = {
//         ...formattedResults,
//         employeeId,
//         periodCount: payDates.length,
//         dateRange: {
//           start: startDate.toISOString(),
//           end: endDate.toISOString(),
//           durationDays: Math.floor(
//             (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
//           ),
//         },
//       };

//       if (useLocalization) {
//         if (validationResult.localizedSummary) {
//           responseData.localizedSummary = validationResult.localizedSummary;
//         }

//         if (validationResult.localizedIssues) {
//           responseData.issues = responseData.issues.map((issue, index) => ({
//             ...issue,
//             localizedMessage: validationResult.localizedIssues?.[index],
//           }));

//           responseData.localization = {
//             locale: effectiveLocale,
//             issues: validationResult.localizedIssues.map((issue, index) => ({
//               ...issue,
//               originalIndex: index,
//             })),
//           };
//         }
//       }

//       return {
//         success: true,
//         data: responseData,
//         metadata: {
//           validatedAt: new Date().toISOString(),
//           wageSystem: wageSystem as WageSystem,
//           activePeriods: payDates.length,
//           ...(useLocalization && { locale: effectiveLocale }),
//         },
//       };
//     } catch (error: any) {
//       const errorMessages = {
//         en: 'Internal server error during validation',
//         ar: 'خطأ داخلي في الخادم أثناء التحقق',
//         fr: 'Erreur interne du serveur pendant la validation',
//         de: 'Interner Serverfehler während der Validierung',
//         tr: 'Doğrulama sırasında sunucu hatası',
//         es: 'Error interno del servidor durante la validación',
//       };

//       const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//       const effectiveLocale = supportedLocales.includes(locale || 'en') ? (locale as Locale) : 'en';

//       const useLocalization = !!locale && locale !== 'en';
//       const errorMessage = useLocalization
//         ? errorMessages[effectiveLocale] || errorMessages.en
//         : 'Internal validation error';

//       const responseData: ValidationData = {
//         valid: false,
//         issueCount: 1,
//         summary: errorMessage,
//         issues: [
//           {
//             type: 'DATE_ORDER',
//             message: 'Internal server error during validation',
//             period: 'N/A',
//             details: {},
//           },
//         ],
//         severity: 'ERROR',
//         employeeId,
//         periodCount: 0,
//         dateRange: {
//           start: new Date().toISOString(),
//           end: new Date().toISOString(),
//           durationDays: 0,
//         },
//       };

//       if (useLocalization) {
//         const messageGenerator = new PayPeriodValidationMessageGenerator();
//         const localizedSummary = messageGenerator.generateMessage(effectiveLocale, {
//           summary: true,
//           periodCount: 0,
//           issueCount: 1,
//         });

//         responseData.localizedSummary = localizedSummary;
//         responseData.localization = {
//           locale: effectiveLocale,
//           issues: [
//             {
//               title: localizedSummary.title,
//               body: errorMessage,
//               originalIndex: 0,
//             },
//           ],
//         };
//       }

//       return {
//         success: false,
//         data: responseData,
//         metadata: {
//           validatedAt: new Date().toISOString(),
//           wageSystem: 'SALARY',
//           activePeriods: 0,
//           ...(useLocalization && { locale: effectiveLocale }),
//         },
//       };
//     }
//   }
//   static async employeeShiftAttendence(employeeId: string) {
//     const method = 'employeeShiftAttendence';
//     const prisma = await getPrisma();
//     try {
//       const actions = await prisma.shiftAttendanceAction.findMany({
//         where: { employeeId },
//         include: {
//           ShiftTempleteDay: {
//             include: {
//               weekday: {
//                 select: {
//                   id: true,
//                   name: true,
//                 },
//               },
//               shiftTemplate: {
//                 select: {
//                   id: true,
//                   shiftName: true,
//                 },
//               },
//             },
//           },
//         },
//         orderBy: {
//           createdAt: 'desc',
//         },
//       });

//       const managerIds = [
//         ...new Set(
//           actions.map((action) => action.acknowledgedBy).filter((id): id is string => Boolean(id)),
//         ),
//       ];

//       const managers = managerIds.length
//         ? await prisma.branchManager.findMany({
//             where: {
//               id: {
//                 in: managerIds,
//               },
//             },
//             select: {
//               id: true,
//               profile: {
//                 select: {
//                   id: true,
//                   profileName: true,
//                   profileRole: true,
//                   user: {
//                     select: {
//                       firstName: true,
//                       lastName: true,
//                     },
//                   },
//                 },
//               },
//             },
//           })
//         : [];

//       const managerById = new Map(managers.map((manager) => [manager.id, manager]));

//       const result = {
//         employeeId,

//         totalActions: actions.length,

//         pendingCount: actions.filter((action) => action.acknowledgementStatus === 'PENDING').length,

//         acknowledgedCount: actions.filter(
//           (action) => action.acknowledgementStatus === 'ACKNOWLEDGED',
//         ).length,

//         lateCount: actions.filter((action) => action.attendanceAction === 'LATE').length,

//         absenceCount: actions.filter((action) => action.attendanceAction === 'ABSENCE').length,

//         actions: actions.map((action) => {
//           const manager = action.acknowledgedBy ? managerById.get(action.acknowledgedBy) : null;

//           return {
//             id: action.id,
//             employeeId: action.employeeId,

//             attendanceAction: action.attendanceAction,
//             acknowledgementStatus: action.acknowledgementStatus,

//             note: action.note,
//             managerNote: action.managerNote,
//             estimatedArrivalTime: action.estimatedArrivalTime,

//             acknowledgedAt: action.acknowledgedAt,
//             acknowledgedBy: action.acknowledgedBy,

//             acknowledgedByManager: manager
//               ? {
//                   id: manager.id,
//                   profileId: manager.profile.id,
//                   profileName: manager.profile.profileName,
//                   firstName: manager.profile.user.firstName,
//                   lastName: manager.profile.user.lastName,
//                   fullName: `${manager.profile.user.firstName} ${manager.profile.user.lastName}`,
//                 }
//               : null,

//             createdAt: action.createdAt,

//             shift: {
//               shiftTemplateDayId: action.shiftTemplateDayId,
//               weekday: action.ShiftTempleteDay.weekday,
//               scheduledStartTime: action.ShiftTempleteDay.startTime,
//               scheduledEndTime: action.ShiftTempleteDay.endTime,
//               shiftTemplate: action.ShiftTempleteDay.shiftTemplate,
//             },
//           };
//         }),
//       };

//       return result;
//     } catch (error: any) {
//       throw new Error(`Failed to employeeShiftAttendence: ${error.message}`);
//     }
//   }

//   static async employeeShiftEdits(employeeId: string) {
//     const method = 'employeeShiftEdits';
//     const prisma = await getPrisma();
//     try {
//       const employeeProfile = await prisma.employee.findUnique({
//         where: { id: employeeId },
//         select: { profileId: true },
//       });

//       if (!employeeProfile?.profileId) {
//         return {
//           employeeId,
//           summary: {
//             totalRequests: 0,
//             pendingRequests: 0,
//             approvedRequests: 0,
//             rejectedRequests: 0,
//             autoAppliedRequests: 0,
//             totalBreakDisputes: 0,
//           },
//           requests: [],
//         };
//       }

//       const profileId = employeeProfile.profileId;

//       const shiftEditRequests = await prisma.shiftEditRequest.findMany({
//         where: {
//           initiatedByProfileId: profileId,
//         },
//         include: {
//           ShiftEditBreakDispute: true,
//           initiatedByProfile: {
//             select: {
//               id: true,
//               profileName: true,
//               profileRole: true,
//               user: {
//                 select: {
//                   firstName: true,
//                   lastName: true,
//                 },
//               },
//             },
//           },
//           manager: {
//             include: {
//               profile: {
//                 select: {
//                   id: true,
//                   profileName: true,
//                   profileRole: true,
//                   user: {
//                     select: {
//                       firstName: true,
//                       lastName: true,
//                     },
//                   },
//                 },
//               },
//             },
//           },
//           actualShift: {
//             include: {
//               actualBreaks: true,
//             },
//           },
//         },
//         orderBy: {
//           createdAt: 'desc',
//         },
//       });

//       const totalRequests = shiftEditRequests.length;
//       const pendingRequests = shiftEditRequests.filter(
//         (request) => request.editStatus === 'PENDING',
//       ).length;
//       const approvedRequests = shiftEditRequests.filter(
//         (request) => request.editStatus === 'APPROVED',
//       ).length;
//       const rejectedRequests = shiftEditRequests.filter(
//         (request) => request.editStatus === 'REJECTED',
//       ).length;
//       const autoAppliedRequests = shiftEditRequests.filter(
//         (request) => request.editStatus === 'AUTO_APPLIED',
//       ).length;

//       const totalBreakDisputes = shiftEditRequests.reduce(
//         (total, request) => total + (request.ShiftEditBreakDispute?.length || 0),
//         0,
//       );

//       const result = {
//         employeeId,
//         summary: {
//           totalRequests,
//           pendingRequests,
//           approvedRequests,
//           rejectedRequests,
//           autoAppliedRequests,
//           totalBreakDisputes,
//         },
//         requests: shiftEditRequests.map((request) => {
//           return {
//             id: request.id,
//             actualShiftId: request.actualShiftId,
//             editStatus: request.editStatus,
//             reason: request.reason,
//             evidenceNote: request.evidenceNote,
//             createdAt: request.createdAt,
//             resolvedAt: request.resolvedAt,
//             resolutionNote: request.resolutionNote,

//             originalShiftStartTime: request.originalShiftStartTime,
//             originalShiftEndTime: request.originalShiftEndTime,

//             disputedShiftStartTime: request.disputedShiftStartTime,
//             disputedShiftEndTime: request.disputedShiftEndTime,

//             adjustedStartTime: request.adjustedStartTime,
//             adjustedEndTime: request.adjustedEndTime,

//             initiatedBy: {
//               id: request.initiatedByProfile.id,
//               profileName: request.initiatedByProfile.profileName,
//               profileRole: request.initiatedByProfile.profileRole,
//               fullName: request.initiatedByProfile.user
//                 ? `${request.initiatedByProfile.user.firstName} ${request.initiatedByProfile.user.lastName}`
//                 : request.initiatedByProfile.profileName,
//             },
//             initiatedByType: request.initiatedByType,

//             resolvedBy: request.manager
//               ? {
//                   id: request.manager.id,
//                   profileId: request.manager.profile.id,
//                   profileName: request.manager.profile.profileName,
//                   firstName: request.manager.profile.user.firstName,
//                   lastName: request.manager.profile.user.lastName,
//                   fullName: `${request.manager.profile.user.firstName} ${request.manager.profile.user.lastName}`,
//                 }
//               : null,

//             breakDisputes:
//               request.ShiftEditBreakDispute?.map((dispute) => ({
//                 id: dispute.id,
//                 breakId: dispute.breakId,
//                 editStatus: dispute.editStatus,
//                 originalStart: dispute.originalStart,
//                 originalEnd: dispute.originalEnd,
//                 disputedStart: dispute.disputedStart,
//                 disputedEnd: dispute.disputedEnd,
//                 adjustedStart: dispute.adjustedStart,
//                 adjustedEnd: dispute.adjustedEnd,
//                 createdAt: dispute.createdAt,
//               })) || [],
//           };
//         }),
//       };

//       return result;
//     } catch (error: any) {
//       throw new Error(`Failed to fetch employee shift edit requests: ${error.message}`);
//     }
//   }
// }

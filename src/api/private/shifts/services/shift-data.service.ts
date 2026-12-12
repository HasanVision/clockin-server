// // services/shift-data.service.ts
// import { getPrisma } from 'src/db/prisma.service';
// import { ShiftValidationService } from './shift-validation.service';
// import { ShiftDataTransformer } from './shift-transformer.service';
// import { ShiftStatisticsService } from './shift-statistics.service';
// import { Locale } from '../../components/notifications/getProcessor/shift-attendance.generator';
// import { EmployeeNamesService } from './employee-names.service';

// export interface ShiftDataOptions {
//   includeValidation?: boolean;
//   includeStatistics?: boolean;
//   includeEmployeeNames?: boolean;
//   strictValidation?: boolean;
//   locale?: Locale;
// }

// export interface ShiftDataResult {
//   shift: any;
//   statistics?: any;
//   employeeNames?: string[];
//   validation?: any;
// }

// export class ShiftDataService {
//   /**
//    * Get complete shift data with optional validation and statistics
//    * This can be reused across multiple controllers
//    */
//   static async getShiftData(
//     shiftId: string,
//     options: ShiftDataOptions = {},
//   ): Promise<ShiftDataResult> {
//     const {
//       includeValidation = true,
//       includeStatistics = true,
//       includeEmployeeNames = true,
//       strictValidation = false,
//       locale = 'en',
//     } = options;
//     const prisma = await getPrisma();
//     // Fetch shift details
//     const shiftDetails = await prisma.shiftTemplate.findUnique({
//       where: { id: shiftId },
//       include: {
//         shiftTemplatedays: {
//           where: { isActive: true },
//           include: {
//             shiftTemplateBreaks: true,
//             weekday: true,
//           },
//           orderBy: { weekday: { name: 'desc' } },
//         },
//       },
//     });

//     if (!shiftDetails) {
//       throw new Error(`Shift not found with ID: ${shiftId}`);
//     }

//     // Transform data
//     const shiftForResponse = ShiftDataTransformer.toApiResponse(shiftDetails);
//     const result: ShiftDataResult = { shift: shiftForResponse };

//     // Include statistics if requested
//     if (includeStatistics) {
//       const shiftForStats = ShiftDataTransformer.toInternalFormat(shiftDetails);
//       const employeeCount = await ShiftStatisticsService.getEmployeeCount(shiftId);
//       const statistics = ShiftStatisticsService.calculateStatistics(shiftForStats, employeeCount);
//       result.statistics = statistics;
//     }

//     if (includeEmployeeNames) {
//       const employeeNames = await EmployeeNamesService.getEmployeeNames(shiftId);
//       result.employeeNames = employeeNames;
//     }

//     // Include validation if requested
//     if (includeValidation) {
//       const validationResult = ShiftValidationService.validateShiftDays(
//         shiftForResponse.shiftTemplatedays,
//         { locale, strict: strictValidation },
//       );
//       result.validation = {
//         isValid: validationResult.isValid,
//         issues: validationResult.issues.length > 0 ? validationResult.issues : undefined,
//         summary: validationResult.summary,
//       };
//     }

//     return result;
//   }

//   /**
//    * Get just the shift template (no stats or validation)
//    */
//   static async getShiftTemplate(shiftId: string): Promise<any> {
//     const prisma = await getPrisma();

//     const shiftDetails = await prisma.shiftTemplate.findUnique({
//       where: { id: shiftId },
//       include: {
//         shiftTemplatedays: {
//           where: { isActive: true },
//           include: {
//             shiftTemplateBreaks: true,
//             weekday: true,
//           },
//         },
//       },
//     });

//     if (!shiftDetails) {
//       throw new Error(`Shift not found with ID: ${shiftId}`);
//     }

//     return ShiftDataTransformer.toApiResponse(shiftDetails);
//   }
// }

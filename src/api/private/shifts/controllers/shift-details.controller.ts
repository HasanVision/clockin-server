// // controllers/shift-details.controller.ts
// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { ShiftValidationService } from '../services/shift-validation.service';
// import { ShiftDataTransformer } from '../services/shift-transformer.service';
// import { ShiftStatisticsService } from '../services/shift-statistics.service';
// // import { ShiftLogger } from '../services/shift-logger.service';
// import { Locale } from '../../components/notifications/getProcessor/shift-attendance.generator';
// import { EmployeeNamesService } from '../services/employee-names.service';
// import { safeParam } from '../../../express-helpers';

// export const getShiftDetailsById: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const startTime = Date.now();
//   const prisma = await getPrisma();
//   const shiftId = safeParam(req.params['shiftId']);

//   if (!shiftId) {
//     res.status(400).json({
//       success: false,
//       error: 'Shift ID is required',
//     });
//     return;
//   }

//   const locale = (req.locale as Locale) || 'en';

//   try {
//     // 1. Fetch shift details from database
//     const queryStart = Date.now();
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
//     // ShiftLogger.logPerformance('Database query', Date.now() - queryStart);

//     if (!shiftDetails) {
//       console.warn(`⚠️ Shift not found: ${shiftId}`);
//       res.status(404).json({
//         success: false,
//         message: 'Shift not found.',
//       });
//       return;
//     }

//     // 2. Log shift details (development only)
//     // ShiftLogger.logShiftDetails(shiftDetails);

//     const shiftForStats = ShiftDataTransformer.toInternalFormat(shiftDetails);
//     const shiftForResponse = ShiftDataTransformer.toApiResponse(shiftDetails);

//     // 3. Get statistics (without names)
//     const employeeCount = await ShiftStatisticsService.getEmployeeCount(shiftId);
//     const statistics = ShiftStatisticsService.calculateStatistics(shiftForStats, employeeCount);

//     // 4. Get employee names separately
//     const employeeNames = await EmployeeNamesService.getEmployeeNames(shiftId);

//     // 5. Add names to statistics
//     // const statisticsWithNames = {
//     //   ...statistics,
//     //   employeeNames: employeeNames,
//     // };

//     // 6. Validate shift schedule
//     const validationResult = ShiftValidationService.validateShiftDays(
//       shiftForResponse.shiftTemplatedays,
//       { locale, strict: false },
//     );

//     // 7. Log validation warnings if any
//     // ShiftLogger.logValidationWarning(validationResult, shiftDetails.shiftName);

//     // 8. Prepare response
//     const response = {
//       success: true,
//       data: {
//         shift: shiftForResponse,
//         statistics, // This now includes employeeNames
//         employeeNames,
//         validation: {
//           isValid: validationResult.isValid,
//           issues: validationResult.issues.length > 0 ? validationResult.issues : undefined,
//           summary: validationResult.summary,
//         },
//       },
//       message:
//         validationResult.issues.length > 0
//           ? 'Shift details retrieved successfully with validation warnings'
//           : 'Shift details retrieved successfully',
//     };

//     // ShiftLogger.logPerformance('getShiftDetailsById', Date.now() - startTime);

//     res.status(200).json(response);
//   } catch (error) {
//     // ShiftLogger.logError('getShiftDetailsById', error, { shiftId });
//     res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//       error:
//         process.env['NODE_ENV'] === 'development' && error instanceof Error
//           ? error.message
//           : undefined,
//     });
//   }
// };

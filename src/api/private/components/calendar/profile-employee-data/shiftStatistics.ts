// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { ActualShift, ActualBreak } from '@prisma/client';
// import {
//   ErrorResponse,
//   parseErrorResponse,
//   parseStatisticsResponse,
//   StatisticsResponse,
// } from '../../../../../zod';

// export const getStatistics = async (
//   req: Request,
//   res: Response<StatisticsResponse | ErrorResponse>,
// ): Promise<void> => {
//   const { selectedProfileId: profileId } = req.auth;
//   const prisma = await getPrisma();
//   try {
//     const employee = await prisma.employee.findFirst({
//       where: { profileId },
//       select: { id: true },
//     });

//     if (!employee) {
//       const errorResponse: ErrorResponse = parseErrorResponse({
//         success: false,
//         error: 'Employee not found',
//       });
//       res.status(404).json(errorResponse);
//       return;
//     }

//     const today = new Date();
//     const startOfDay = new Date(today.setHours(0, 0, 0, 0));
//     const endOfDay = new Date(today.setHours(23, 59, 59, 999));

//     const workData = await prisma.actualShift.findMany({
//       where: {
//         employeeId: employee.id,
//         startTime: {
//           gte: startOfDay,
//           lt: endOfDay,
//         },
//       },
//       include: { actualBreaks: true },
//     });

//     // Helper function to calculate duration in minutes
//     const calculateDurationMinutes = (start: Date, end: Date | null = null): number => {
//       const endTime = end || new Date();
//       return Math.floor((endTime.getTime() - new Date(start).getTime()) / 60000);
//     };

//     // Initialize statistics variables
//     let totalWorkedMinutes = 0;
//     let totalBreakMinutes = 0;
//     let completedShifts = 0;
//     let inProgressShift: (ActualShift & { actualBreaks: ActualBreak[] }) | null = null;
//     let totalBreaks = 0;
//     let completedBreaks = 0;

//     // Process each shift
//     workData.forEach((shift) => {
//       const shiftDuration = shift.endTime
//         ? calculateDurationMinutes(shift.startTime, shift.endTime)
//         : calculateDurationMinutes(shift.startTime);

//       if (shift.endTime) {
//         completedShifts++;
//         totalWorkedMinutes += shiftDuration;
//       } else {
//         inProgressShift = shift;
//         totalWorkedMinutes += shiftDuration;
//       }

//       // Process each break
//       shift.actualBreaks.forEach((breakItem) => {
//         totalBreaks++;
//         if (breakItem.endBreakTime) {
//           completedBreaks++;
//           totalBreakMinutes += calculateDurationMinutes(
//             breakItem.startBreakTime,
//             breakItem.endBreakTime,
//           );
//         }
//       });
//     });

//     // Calculate derived metrics
//     const netWorkedMinutes = Math.max(0, totalWorkedMinutes - totalBreakMinutes);

//     const averageBreakDuration =
//       completedBreaks > 0 ? Math.round(totalBreakMinutes / completedBreaks) : 0;

//     // Build response
//     const responseData: StatisticsResponse = {
//       success: true,
//       statistics: {
//         summary: {
//           totalShifts: workData.length,
//           completedShifts,
//           inProgressShifts: inProgressShift ? 1 : 0,
//           totalBreaks,
//           completedBreaks,
//           inProgressBreaks: totalBreaks - completedBreaks,
//         },
//         timeMetrics: {
//           totalWorkedMinutes,
//           totalBreakMinutes,
//           netWorkedMinutes,

//           averageBreakDuration,
//         },
//       },
//       message: 'Work statistics retrieved successfully',
//     };

//     const validatedResponse = parseStatisticsResponse(responseData);
//     res.status(200).json(validatedResponse);
//   } catch (error) {
//     console.error('Error processing request:', error);
//     const errorResponse: ErrorResponse = parseErrorResponse({
//       success: false,
//       error: 'Internal Server Error',
//     });
//     res.status(500).json(errorResponse);
//   }
// };

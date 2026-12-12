// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { CurrentWorkStatusResponseSchema } from '../../../../zod';

// const getCurrentWorkStatus = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const { userId, selectedProfileId: profileId } = req.auth;

//     if (!userId || !profileId) {
//       console.warn('⚠️ [getCurrentWorkStatus] User or profile not authenticated', {
//         userId,
//         profileId,
//       });
//       res.status(401).json({ error: 'User or profile not authenticated' });
//       return;
//     }

//     const currentShift = await prisma.actualShift.findFirst({
//       where: {
//         status: 'in_progress',
//         profileId,
//         shiftType: { in: ['regular', 'overtime'] },
//       },
//       include: {
//         shiftLocations: {
//           orderBy: { timestamp: 'desc' },
//           take: 1, // Get most recent location
//         },
//       },
//     });

//     let profileWageSystem = null;

//     const employee = await prisma.employee.findFirst({
//       where: { profileId },
//       select: { id: true },
//     });

//     if (employee) {
//       const payData = await prisma.employeePayData.findFirst({
//         where: { employeeId: employee.id, status: 'CURRENT' },
//         select: { wageSystem: true },
//       });

//       profileWageSystem = payData?.wageSystem;
//     }

//     if (!profileWageSystem) {
//       console.warn('⚠️ [getCurrentWorkStatus] No wage system found for profile', { profileId });
//     }

//     // --- Break Info ---
//     let currentBreak = null;
//     if (currentShift) {
//       currentBreak = await prisma.actualBreak.findFirst({
//         where: {
//           actualShiftId: currentShift.id,
//           progressStatus: 'in_progress',
//         },
//       });
//     }

//     // --- Map Shift with Location ---
//     const mappedShift = currentShift
//       ? {
//           id: currentShift.id,
//           shiftTemplateDayId: currentShift.shiftTemplateDayId || null,
//           isTemplateBased: currentShift.shiftTemplateDayId !== null,
//           startTime: currentShift.startTime?.toISOString(),
//           scheduledStartShift:
//             currentShift.scheduledStartShift?.toISOString() ||
//             currentShift.startTime?.toISOString(),
//           scheduledEndShift:
//             currentShift.scheduledEndShift?.toISOString() || new Date().toISOString(),
//           nameOther: currentShift.nameOther || null,
//           endTime: currentShift.endTime?.toISOString() || null,
//           shiftNote: currentShift.shiftNote || null,
//           status: currentShift.status,
//           shiftType: currentShift.shiftType as 'regular' | 'overtime',
//           profileId: currentShift.profileId,
//           createdAt: currentShift.createdAt.toISOString(),
//           updatedAt: currentShift.updatedAt.toISOString(),
//           // Include locations if needed (optional)
//           locations:
//             currentShift.shiftLocations?.map((loc) => ({
//               id: loc.id,
//               actualShiftId: loc.actualShiftId,
//               lat: loc.lat,
//               lon: loc.lon,
//               deviceType: loc.deviceType,
//               actionType: loc.actionType,
//               accuracy: loc.accuracy,
//               timestamp: loc.timestamp.toISOString(),
//               createdAt: loc.createdAt.toISOString(),
//             })) || [],
//         }
//       : null;

//     // --- Map Break ---
//     const mappedBreak = currentBreak
//       ? {
//           id: currentBreak.id,
//           actualShiftId: currentBreak.actualShiftId,
//           breakTemplateId: currentBreak.breakTemplateId || null,
//           startBreakTime: currentBreak.startBreakTime?.toISOString() || null,
//           scheduledStartBreak: currentBreak.breakTemplateId
//             ? currentBreak.scheduledStartBreak?.toISOString() || null
//             : null,
//           scheduledEndBreak: currentBreak.breakTemplateId
//             ? currentBreak.scheduledEndBreak?.toISOString() || null
//             : null,
//           endBreakTime: currentBreak.endBreakTime?.toISOString() || null,
//           progressStatus: currentBreak.progressStatus,
//           breakNote: currentBreak.breakNote || null,
//           breakName: currentBreak.breakName || null,
//           createdAt: currentBreak.createdAt.toISOString(),
//           updatedAt: currentBreak.updatedAt.toISOString(),
//         }
//       : null;

//     // --- Build raw response ---
//     const rawResponse = {
//       success: true,
//       message: 'Current work status retrieved successfully',
//       data: {
//         shift: mappedShift,
//         break: mappedBreak,
//         profileWageSystem,
//       },
//     };

//     // Validate response
//     try {
//       const parsedResponse = CurrentWorkStatusResponseSchema.parse(rawResponse);

//       res.status(200).json(parsedResponse);
//     } catch (validationError) {
//       console.error('❌ [getCurrentWorkStatus] Response validation failed:', validationError);
//       console.warn('⚠️ [getCurrentWorkStatus] Sending unvalidated response with warning');

//       // Still return the data but with a warning header
//       res.setHeader('X-Validation-Warning', 'Response schema validation failed');
//       res.status(500).json({
//         success: false,
//         message: 'Data validation error',
//         error: process.env['NODE_ENV'] === 'development' ? validationError : undefined,
//       });
//     }
//   } catch (error) {
//     console.error('🔥 [getCurrentWorkStatus] Fatal error:', {
//       error,
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//     });
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default getCurrentWorkStatus;

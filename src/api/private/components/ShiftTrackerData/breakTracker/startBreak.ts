// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { pusherServer } from '../../../../../../server/pusher';
// import { CurrentWorkStatusResponseSchema } from '../../../../../zod';
// import { safeParam } from '../../../../express-helpers';

// const startBreak = async (req: Request, res: Response): Promise<void> => {
//   const requestStartTime = Date.now();
//   const { startTime, breakId, breakName: requestBreakName, note, location } = req.body;
//   // const { shiftId: actualShiftId } = req.params;
//   const prisma = await getPrisma();
//   const actualShiftId = safeParam(req.params['shiftId']);
//   const { selectedProfileId: profileId } = req.auth;

//   if (!profileId) {
//     console.warn('[startBreak] ❌ No profileId found in auth');
//     res.status(400).json({ error: 'No profile selected' });
//     return;
//   }

//   if (!actualShiftId) {
//     console.warn('[startBreak] ❌ No shiftId provided');
//     res.status(400).json({ error: 'Shift ID is required' });
//     return;
//   }

//   try {
//     const existingShift = await prisma.actualShift.findFirst({
//       where: {
//         id: actualShiftId,
//         profileId,
//         status: 'in_progress',
//       },
//       include: {
//         employee: {
//           include: {
//             branch: {
//               include: { timezone: true },
//             },
//           },
//         },
//       },
//     });

//     if (!existingShift) {
//       console.warn(`[startBreak] ❌ No active shift found for ID: ${actualShiftId}`);
//       res.status(404).json({ error: 'Active shift not found' });
//       return;
//     }

//     const branchTimezone = existingShift.employee?.branch?.timezone?.name || 'America/Toronto';

//     const activeBreak = await prisma.actualBreak.findFirst({
//       where: {
//         actualShiftId,
//         progressStatus: 'in_progress',
//       },
//     });

//     if (activeBreak) {
//       console.warn(`[startBreak] ❌ Active break already exists: ${activeBreak.id}`);
//       res.status(400).json({ error: 'A break is already in progress' });
//       return;
//     }

//     // -------------------------------------------------------
//     // CALCULATE SCHEDULED BREAK TIMES - WITH isEndNextDay SUPPORT
//     // -------------------------------------------------------
//     let scheduledStartBreak: Date | null = null;
//     let scheduledEndBreak: Date | null = null;
//     let breakName = requestBreakName;

//     if (breakId) {
//       const breakTemplate = await prisma.shiftBreakTemplate.findUnique({
//         where: { id: breakId },
//         include: {
//           shiftDayTemplate: {
//             include: {
//               shiftTemplate: true,
//             },
//           },
//         },
//       });

//       if (breakTemplate) {
//         // Get today's UTC date (midnight UTC)
//         const todayUTC = new Date();
//         todayUTC.setUTCHours(0, 0, 0, 0);

//         // Template times are already in UTC - use them directly
//         if (breakTemplate.startTime) {
//           scheduledStartBreak = new Date(todayUTC);
//           scheduledStartBreak.setUTCHours(
//             breakTemplate.startTime.getUTCHours(),
//             breakTemplate.startTime.getUTCMinutes(),
//             breakTemplate.startTime.getUTCSeconds(),
//             breakTemplate.startTime.getUTCMilliseconds(),
//           );
//         }

//         if (breakTemplate.endTime) {
//           scheduledEndBreak = new Date(todayUTC);
//           scheduledEndBreak.setUTCHours(
//             breakTemplate.endTime.getUTCHours(),
//             breakTemplate.endTime.getUTCMinutes(),
//             breakTemplate.endTime.getUTCSeconds(),
//             breakTemplate.endTime.getUTCMilliseconds(),
//           );
//         }

//         // Handle overnight breaks using isEndNextDay flag OR auto-detection
//         if (scheduledStartBreak && scheduledEndBreak) {
//           const autoDetectedOvernight = scheduledEndBreak <= scheduledStartBreak;
//           const flagOvernight = breakTemplate.isEndNextDay === true;

//           // Use flag if explicitly set, otherwise use auto-detection
//           const shouldAddNextDay = flagOvernight || autoDetectedOvernight;

//           if (shouldAddNextDay) {
//             scheduledEndBreak.setUTCDate(scheduledEndBreak.getUTCDate() + 1);
//           }

//           // Log inconsistencies for debugging
//           if (flagOvernight !== autoDetectedOvernight) {
//             console.warn('[startBreak] ⚠️ Break overnight inconsistency:', {
//               breakName: breakTemplate.name,
//               breakId: breakTemplate.id,
//               isEndNextDay: flagOvernight,
//               autoDetected: autoDetectedOvernight,
//               startTime: breakTemplate.startTime.toISOString(),
//               endTime: breakTemplate.endTime.toISOString(),
//             });
//           }
//         }

//         breakName = breakTemplate.name;
//       } else {
//         console.warn('[startBreak] ⚠️ No break template found for id:', breakId);
//       }
//     } else if (requestBreakName) {
//       breakName = requestBreakName;
//     } else {
//       console.warn('[startBreak] ⚠️ No breakId or breakName provided');
//     }

//     const breakStartTime = new Date(startTime);

//     if (isNaN(breakStartTime.getTime())) {
//       console.error('[startBreak] ❌ Invalid startTime received:', startTime);
//       res.status(400).json({ error: 'Invalid startTime format' });
//       return;
//     }

//     const result = await prisma.$transaction(async (tx) => {
//       const newBreak = await tx.actualBreak.create({
//         data: {
//           actualShiftId,
//           breakTemplateId: breakId || null,
//           scheduledStartBreak,
//           scheduledEndBreak,
//           breakName,
//           breakNote: note || null,
//           startBreakTime: breakStartTime,
//           progressStatus: 'in_progress',
//         },
//       });

//       if (location?.lat && location?.lon) {
//         await tx.actualShiftLocation.create({
//           data: {
//             actualShiftId,
//             lat: location.lat,
//             lon: location.lon,
//             actionType: 'BREAK_START',
//             accuracy: location.accuracy || null,
//             deviceType: location.deviceType || null,
//             timestamp: location.capturedAt ? new Date(location.capturedAt) : new Date(),
//           },
//         });
//       }

//       return newBreak;
//     });

//     const currentShift = await prisma.actualShift.findFirst({
//       where: {
//         status: 'in_progress',
//         profileId,
//       },
//     });

//     // Get wage system
//     let profileWageSystem: string | null = null;
//     if (currentShift) {
//       const employee = await prisma.employee.findFirst({
//         where: { profileId },
//         select: { id: true },
//       });

//       if (employee) {
//         const payData = await prisma.employeePayData.findFirst({
//           where: { employeeId: employee.id, status: 'CURRENT' },
//           select: { wageSystem: true },
//         });
//         profileWageSystem = payData?.wageSystem ?? null;
//       }
//     }

//     const responseData = {
//       success: true,
//       message: 'Break started successfully',
//       data: {
//         shift: currentShift
//           ? {
//               ...currentShift,
//               startTime: currentShift.startTime.toISOString(),
//               scheduledStartShift: currentShift.scheduledStartShift?.toISOString() || null,
//               scheduledEndShift: currentShift.scheduledEndShift?.toISOString() || null,
//               endTime: currentShift.endTime?.toISOString() || null,
//               createdAt: currentShift.createdAt.toISOString(),
//               updatedAt: currentShift.updatedAt.toISOString(),
//             }
//           : null,
//         break: {
//           ...result,
//           startBreakTime: result.startBreakTime?.toISOString() || null,
//           scheduledStartBreak: result.scheduledStartBreak?.toISOString() || null,
//           scheduledEndBreak: result.scheduledEndBreak?.toISOString() || null,
//           endBreakTime: result.endBreakTime?.toISOString() || null,
//           createdAt: result.createdAt.toISOString(),
//           updatedAt: result.updatedAt.toISOString(),
//         },
//         profileWageSystem,
//       },
//     };

//     const validatedResponse = CurrentWorkStatusResponseSchema.parse(responseData);

//     pusherServer.events.triggerBreakStarted(profileId, validatedResponse);

//     res.status(200).json(validatedResponse);
//   } catch (error) {
//     const duration = Date.now() - requestStartTime;
//     console.error('\n=================================');
//     console.error('[startBreak] ❌ ERROR CREATING BREAK');
//     console.error('=================================');
//     console.error('[startBreak] Duration:', duration, 'ms');
//     console.error('[startBreak] Error details:', {
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//     });
//     console.error('[startBreak] Request context:', {
//       profileId,
//       shiftId: actualShiftId,
//       breakId,
//       breakName: requestBreakName,
//       startTime,
//       timestamp: new Date().toISOString(),
//     });
//     console.error('=================================\n');

//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default startBreak;

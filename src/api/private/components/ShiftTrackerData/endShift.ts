// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { pusherServer } from '../../../../../server/pusher';

// const endShift = async (req: Request, res: Response): Promise<void> => {
//   const requestStartTime = Date.now();
//   const prisma = await getPrisma();
//   try {
//     const { shiftId, endTime, note, reason, location } = req.body;
//     const { selectedProfileId: profileId } = req.auth;
//     const timezone = req.timezone;

//     // Validation
//     if (!profileId) {
//       console.warn('[endShift] No profileId in auth');
//       res.status(400).json({ error: 'No profile selected' });
//       return;
//     }

//     if (!shiftId) {
//       console.warn('[endShift] Missing shiftId');
//       res.status(400).json({ error: 'Invalid shiftId' });
//       return;
//     }

//     if (!endTime) {
//       console.warn('[endShift] Missing endTime');
//       res.status(400).json({ error: 'Invalid endTime' });
//       return;
//     }

//     // Find the shift
//     const shift = await prisma.actualShift.findUnique({
//       where: { id: shiftId },
//       include: {
//         employee: {
//           select: {
//             id: true,
//             profileId: true,
//             branchId: true,
//           },
//         },
//       },
//     });

//     if (!shift) {
//       console.error(`❌ [endShift] Shift not found: ${shiftId}`);
//       res.status(404).json({ error: 'Shift entry not found' });
//       return;
//     }

//     // Verify ownership
//     if (shift.profileId !== profileId) {
//       console.warn(
//         `❌ [endShift] Unauthorized: profile ${profileId} trying to end shift ${shiftId} belonging to ${shift.profileId}`,
//       );
//       res.status(403).json({ error: 'Unauthorized: This shift does not belong to you' });
//       return;
//     }

//     // Check if shift is already completed
//     if (shift.status === 'completed') {
//       console.warn(`⚠️ [endShift] Shift already completed: ${shiftId}`);
//       res.status(400).json({ error: 'Shift is already completed' });
//       return;
//     }

//     // Check if shift is in progress
//     if (shift.status !== 'in_progress') {
//       console.warn(`⚠️ [endShift] Shift is not in progress. Status: ${shift.status}`);
//       res.status(400).json({ error: `Cannot end shift with status: ${shift.status}` });
//       return;
//     }

//     const startTime = new Date(shift.startTime!);
//     const endTimeDate = new Date(endTime);

//     // Validate end time is after start time
//     if (endTimeDate <= startTime) {
//       console.warn(
//         `⚠️ [endShift] End time (${endTimeDate.toISOString()}) is not after start time (${startTime.toISOString()})`,
//       );
//       res.status(400).json({ error: 'End time must be after start time' });
//       return;
//     }

//     // Calculate minutes worked
//     const minutesWorked = Math.round((endTimeDate.getTime() - startTime.getTime()) / (1000 * 60));

//     const hoursWorked = (minutesWorked / 60).toFixed(2);

//     const result = await prisma.$transaction(async (tx) => {
//       // Update the shift
//       const updatedShift = await tx.actualShift.update({
//         where: { id: shiftId },
//         data: {
//           endTime: endTimeDate,
//           status: 'completed',
//           endedByProfileId: profileId,
//           shiftNote: note || shift.shiftNote,
//           updatedAt: new Date(),
//         },
//       });

//       if (location?.lat && location?.lon) {
//         await tx.actualShiftLocation.create({
//           data: {
//             actualShiftId: shiftId,
//             lat: location.lat,
//             lon: location.lon,
//             actionType: 'CLOCK_OUT',
//             accuracy: location.accuracy || null,
//             deviceType: location.deviceType || null,
//             timestamp: location.capturedAt ? new Date(location.capturedAt) : new Date(),
//           },
//         });
//       }

//       // Check if there are any active breaks and auto-end them
//       const activeBreak = await tx.actualBreak.findFirst({
//         where: {
//           actualShiftId: shiftId,
//           progressStatus: 'in_progress',
//         },
//       });

//       if (activeBreak) {
//         await tx.actualBreak.update({
//           where: { id: activeBreak.id },
//           data: {
//             endBreakTime: endTimeDate,
//             progressStatus: 'completed',
//             updatedAt: new Date(),
//           },
//         });
//       }

//       return updatedShift;
//     });

//     // Trigger Pusher event for real-time updates
//     const pusherPayload = {
//       ...result,
//       minutesWorked,
//       endedAt: endTimeDate.toISOString(),
//     };

//     pusherServer.events.triggerShiftEnded(profileId, pusherPayload);

//     const requestDuration = Date.now() - requestStartTime;

//     res.status(200).json({
//       success: true,
//       message: 'Shift ended successfully',
//       data: {
//         shift: result,
//         minutesWorked,
//         hoursWorked: parseFloat(hoursWorked),
//       },
//     });
//   } catch (error) {
//     const requestDuration = Date.now() - requestStartTime;
//     console.error(`❌ [endShift] Error after ${requestDuration}ms:`, {
//       error: error,
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//       body: req.body,
//       profileId: req.auth?.selectedProfileId,
//     });

//     res.status(500).json({
//       error: 'Internal Server Error',
//       message: process.env['NODE_ENV'] === 'development',
//     });
//   }
// };

// export default endShift;

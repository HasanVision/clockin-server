// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { pusherServer } from '../../../../../../server/pusher';
// import { safeParam } from '../../../../express-helpers';

// const endCurrentBreak = async (req: Request, res: Response): Promise<void> => {
//   const requestStartTime = Date.now();
//   const prisma = await getPrisma();
//   try {
//     const { userId, selectedProfileId: profileId } = req.auth;
//     // const { breakId } = req.params;
//     const breakId = safeParam(req.params['breakId']);
//     const { location, note } = req.body;

//     if (!userId || !profileId) {
//       console.warn('[endCurrentBreak] Authentication required');
//       res.status(403).json({ error: 'Authentication required' });
//       return;
//     }

//     if (!breakId) {
//       console.warn('[endCurrentBreak] No breakId provided');
//       res.status(400).json({ error: 'Break ID is required' });
//       return;
//     }

//     // Find the active break with shift information
//     const activeBreak = await prisma.actualBreak.findFirst({
//       where: {
//         id: breakId,
//         progressStatus: 'in_progress',
//       },
//       include: {
//         actualShift: {
//           select: {
//             id: true,
//             profileId: true,
//             shiftLocations: true,
//           },
//         },
//       },
//     });

//     if (!activeBreak) {
//       console.warn(`[endCurrentBreak] No active break found for ID: ${breakId}`);
//       res.status(404).json({
//         error: 'No active break found',
//         message: 'Either the break is already completed or does not exist',
//       });
//       return;
//     }

//     // Verify ownership
//     if (activeBreak.actualShift.profileId !== profileId) {
//       console.warn(
//         `[endCurrentBreak] Unauthorized: profile ${profileId} trying to end break ${breakId} belonging to ${activeBreak.actualShift.profileId}`,
//       );
//       res.status(403).json({ error: 'Unauthorized: This break does not belong to you' });
//       return;
//     }

//     const breakStartedAt = activeBreak.startBreakTime;
//     const breakEndedAt = new Date();
//     const durationMs = breakEndedAt.getTime() - breakStartedAt.getTime();
//     const durationMinutes = Math.floor(durationMs / (1000 * 60));
//     const durationHours = (durationMinutes / 60).toFixed(2);

//     const result = await prisma.$transaction(async (tx) => {
//       // Update the break
//       const updatedBreak = await tx.actualBreak.update({
//         where: { id: breakId },
//         data: {
//           progressStatus: 'completed',
//           endBreakTime: breakEndedAt,
//           breakNote: note || activeBreak.breakNote,
//           updatedAt: new Date(),
//         },
//       });

//       if (location?.lat && location?.lon) {
//         await tx.actualShiftLocation.create({
//           data: {
//             actualShiftId: activeBreak.actualShiftId,
//             lat: location.lat,
//             lon: location.lon,
//             actionType: 'BREAK_END',
//             accuracy: location.accuracy || null,
//             deviceType: location.deviceType || null,
//             timestamp: location.capturedAt ? new Date(location.capturedAt) : new Date(),
//           },
//         });
//       }
//       return updatedBreak;
//     });

//     // Prepare response
//     const response = {
//       success: true,
//       message: 'Break ended successfully',
//       data: {
//         breakId: result.id,
//         duration: {
//           minutes: durationMinutes,
//           hours: parseFloat(durationHours),
//         },
//         endedAt: breakEndedAt.toISOString(),
//       },
//     };

//     // Trigger Pusher event
//     pusherServer.events.triggerBreakEnded(profileId, {
//       ...result,
//       durationMinutes,
//       endedAt: breakEndedAt.toISOString(),
//     });

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('[endCurrentBreak] ❌ Error ending break:', {
//       error,
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//     });
//     res.status(500).json({
//       error: 'Internal Server Error',
//       message: 'Failed to end break',
//     });
//   }
// };

// export default endCurrentBreak;

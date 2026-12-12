// import { Request, Response, RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const acknowledgeAttendance: RequestHandler = async (req: Request, res: Response) => {
//   const logPrefix = `[acknowledgeAttendance][${new Date().toISOString()}]`;

//   const { attendanceActionId, managerNote } = req.body;
//   const userId = req.userId;
//   const profileId = req.auth.selectedProfileId;
//   const prisma = await getPrisma();
//   try {
//     const manager = await prisma.branchManager.findFirst({
//       where: { profileId },
//       select: { id: true },
//     });

//     if (!manager) {
//       console.warn(`${logPrefix} ⚠️ No manager found for profile:`, profileId);
//     }

//     const profile = await prisma.profile.findUnique({
//       where: { id: profileId },
//       include: {
//         user: {
//           select: {
//             firstName: true,
//             lastName: true,
//           },
//         },
//       },
//     });

//     if (!profile) {
//       console.error(`${logPrefix} ❌ Manager profile not found for profileId=${profileId}`);
//       res.status(404).json({ success: false, message: 'Manager profile not found' });
//       return;
//     }

//     const updatedAttendance = await prisma.shiftAttendanceAction.update({
//       where: { id: attendanceActionId },
//       data: {
//         acknowledgementStatus: 'ACKNOWLEDGED',
//         acknowledgedAt: new Date(),
//         acknowledgedBy: manager?.id,
//         managerNote: managerNote || null,
//       },
//     });

//     res.status(200).json({
//       success: true,
//       message: 'Attendance report acknowledged successfully',
//       data: updatedAttendance,
//     });
//   } catch (error) {
//     console.error(`${logPrefix} 🔥 Error acknowledging attendance:`, error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to acknowledge attendance report',
//     });
//   }
// };

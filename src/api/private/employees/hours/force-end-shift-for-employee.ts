// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getManagerId } from '../../utils/manager';
// import { getEmployeePayCycleData } from './payCylce';
// import { sendShiftForceEndedEmail } from './sendShiftForceEndedEmail';

// export class ActualShiftManagerController {
//   static async forceEndShift(req: Request, res: Response) {
//     const prisma = await getPrisma();
//     try {
//       const {
//         actualShiftId,
//         endReason,
//       }: {
//         actualShiftId: string;
//         endReason?: string;
//       } = req.body;

//       const profileId = req.profileId;
//       const managerId = await getManagerId(profileId);

//       if (!actualShiftId) {
//         return res.status(200).json({
//           success: false,
//           message: 'Actual shift id is required',
//           errors: ['Actual shift id is required'],
//         });
//       }

//       // Get shift with minimal required data
//       const shift = await prisma.actualShift.findUnique({
//         where: { id: actualShiftId },
//         select: {
//           id: true,
//           startTime: true,
//           endTime: true,
//           scheduledEndShift: true,
//           payDateId: true,
//           employeeId: true,
//           actualBreaks: {
//             where: { progressStatus: 'in_progress' },
//             select: { id: true },
//           },
//           employee: {
//             select: {
//               branch: {
//                 select: { name: true },
//               },
//               profile: {
//                 select: {
//                   profileName: true,
//                   timezone: { select: { name: true } },
//                   user: {
//                     select: {
//                       UserEmail: {
//                         where: { type: 'PRIMARY' },
//                         select: { email: true },
//                         take: 1,
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       });

//       if (!shift) {
//         return res.status(200).json({
//           success: false,
//           message: 'Shift not found',
//           errors: ['Shift not found'],
//         });
//       }

//       if (shift.endTime) {
//         return res.status(200).json({
//           success: false,
//           message: 'Shift already ended',
//           errors: ['Shift already ended'],
//         });
//       }

//       const now = new Date();
//       const activeBreak = shift.actualBreaks?.[0];

//       await prisma.$transaction(async (tx) => {
//         if (activeBreak) {
//           await tx.actualBreak.update({
//             where: { id: activeBreak.id },
//             data: {
//               endBreakTime: now,
//               progressStatus: 'completed',
//               updatedAt: now,
//             },
//           });
//         }

//         await tx.actualShift.update({
//           where: { id: shift.id },
//           data: {
//             endTime: now,
//             status: 'completed',
//             endedByProfileId: profileId,
//             updatedAt: now,
//           },
//         });

//         await tx.actualShiftManagerAction.create({
//           data: {
//             actualShiftId: shift.id,
//             managerId,
//             profileId,
//             actionType: 'END_SHIFT',
//             endReason: endReason || null,
//             previousEndTime: shift.endTime,
//             newEndTime: now,
//           },
//         });

//         await tx.actualShiftLocation.create({
//           data: {
//             actualShiftId: shift.id,
//             actionType: 'CLOCK_OUT',
//             timestamp: now,
//             deviceType: 'MANAGER_FORCE_END',
//           },
//         });
//       });

//       // Get manager profile name
//       const managerProfile = await prisma.profile.findUnique({
//         where: { id: profileId },
//         select: { profileName: true },
//       });

//       // Send email if employee has email
//       const employeeEmail = shift.employee?.profile?.user?.UserEmail?.[0]?.email;
//       const employeeTimezone = shift.employee.profile.timezone?.name || 'UTC';

//       if (employeeEmail) {
//         sendShiftForceEndedEmail({
//           employeeEmail: employeeEmail,
//           employeeName: shift.employee.profile.profileName,
//           managerName: managerProfile?.profileName || 'Manager',
//           companyName: shift.employee?.profile?.profileName || 'Your Company',
//           shiftDate: shift.startTime,
//           shiftEndTime: now,
//           scheduledEndTime: shift.scheduledEndShift,
//           endReason: endReason || 'No reason was provided',
//           durationMinutes: Math.round(
//             (now.getTime() - new Date(shift.startTime).getTime()) / (1000 * 60),
//           ),
//           branchName: shift.employee.branch?.name || 'Unknown Branch',
//           employeeTimezone: employeeTimezone,
//         }).catch((emailError) => {
//           console.error('Failed to send force end shift email:', emailError);
//         });
//       }
//       const identifier = { employeeId: shift.employeeId };
//       // Fetch refreshed pay cycle data
//       let refreshedPayCycleData = null;
//       if (shift.payDateId) {
//         refreshedPayCycleData = await getEmployeePayCycleData(identifier, shift.payDateId);
//       }

//       return res.status(200).json({
//         success: true,
//         message: activeBreak ? 'Break and shift ended successfully' : 'Shift ended successfully',
//         data: refreshedPayCycleData,
//       });
//     } catch (error: any) {
//       console.error('❌ forceEndShift error:', error);

//       return res.status(200).json({
//         success: false,
//         message: 'Failed to force end shift',
//         errors: [error?.message || 'Unknown error'],
//       });
//     }
//   }
// }

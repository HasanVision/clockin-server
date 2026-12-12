// import { Request, Response } from 'express';
// import { AppError } from '../../../components/calendar/error-handler';
// import { getPrisma } from 'src/db/prisma.service';
// import { EmployeeDataUtil } from '../../employmentDetails/getData/getEmployeeData';
// import { sendShiftEditRejectedEmail } from './sendShiftEditRejectedEmail';
// import { safeParam } from '../../../../express-helpers';

// class ShiftEditRejectController {
//   public rejectShiftEditRequest = async (req: Request, res: Response): Promise<void> => {
//     const startTime = Date.now();
//     const logPrefix = `[ShiftEditController][rejectShiftEditRequest][${new Date().toISOString()}]`;
//     const prisma = await getPrisma();
//     try {
//       // const { editRequestId } = req.params;
//       const editRequestId = safeParam(req.params['editRequestId']);
//       const { resolutionNote } = req.body as { resolutionNote?: string };
//       const profileId = req.profileId;

//       const cleanResolutionNote =
//         typeof resolutionNote === 'string' && resolutionNote.trim().length > 0
//           ? resolutionNote.trim()
//           : null;

//       if (!editRequestId) {
//         throw new AppError('Edit request ID is required', 400);
//       }

//       const manager = await prisma.branchManager.findFirst({
//         where: {
//           profileId,
//           managerStatus: 'ACTIVE',
//         },
//         select: {
//           id: true,
//           branchId: true,
//           isOwner: true,
//         },
//       });

//       if (!manager) {
//         throw new AppError('Only managers can reject shift edit requests', 403);
//       }

//       const existingRequest = await prisma.shiftEditRequest.findUnique({
//         where: { id: editRequestId },
//         include: {
//           actualShift: {
//             include: {
//               employee: {
//                 include: {
//                   branch: {
//                     select: { name: true },
//                   },
//                 },
//               },
//               actualBreaks: {
//                 select: {
//                   id: true,
//                   breakName: true,
//                   startBreakTime: true,
//                   endBreakTime: true,
//                 },
//               },
//             },
//           },
//           ShiftEditBreakDispute: true,
//         },
//       });

//       if (!existingRequest) {
//         throw new AppError('Shift edit request not found', 404);
//       }

//       if (existingRequest.editStatus !== 'PENDING') {
//         throw new AppError(
//           `Cannot reject request that is already ${existingRequest.editStatus.toLowerCase()}`,
//           400,
//         );
//       }

//       await prisma.$transaction(async (tx) => {
//         await tx.shiftEditRequest.update({
//           where: { id: editRequestId },
//           data: {
//             editStatus: 'REJECTED',
//             resolvedById: manager.id,
//             resolvedAt: new Date(),
//             resolutionNote: cleanResolutionNote,
//             adjustedStartTime: existingRequest.originalShiftStartTime,
//             adjustedEndTime: existingRequest.originalShiftEndTime,
//           },
//         });

//         if (existingRequest.ShiftEditBreakDispute.length > 0) {
//           await Promise.all(
//             existingRequest.ShiftEditBreakDispute.map((breakDispute) =>
//               tx.shiftEditBreakDispute.update({
//                 where: { id: breakDispute.id },
//                 data: {
//                   editStatus: 'REJECTED',
//                   adjustedStart: breakDispute.originalStart,
//                   adjustedEnd: breakDispute.originalEnd,
//                 },
//               }),
//             ),
//           );
//         }
//       });

//       // Send email notification with breaks
//       const employeeProfile = await prisma.profile.findUnique({
//         where: { id: existingRequest.actualShift?.employee?.profileId },
//         select: {
//           profileName: true,
//           user: {
//             select: {
//               UserEmail: {
//                 where: { type: 'PRIMARY' },
//                 select: { email: true },
//                 take: 1,
//               },
//             },
//           },
//         },
//       });

//       const managerProfile = await prisma.profile.findUnique({
//         where: { id: profileId },
//         select: { profileName: true },
//       });

//       const employeeEmail = employeeProfile?.user?.UserEmail?.[0]?.email;

//       // Format break disputes for email - match with actual breaks by index or time
//       const breakDisputes = existingRequest.ShiftEditBreakDispute.map((dispute, index) => {
//         const matchingBreak = existingRequest.actualShift?.actualBreaks?.[index];
//         return {
//           breakName: matchingBreak?.breakName || `Break ${index + 1}`,
//           originalStart: dispute.originalStart,
//           originalEnd: dispute.originalEnd,
//           requestedStart: dispute.disputedStart,
//           requestedEnd: dispute.disputedEnd,
//         };
//       });

//       // In the controller, when calling sendShiftEditRejectedEmail
//       if (
//         employeeEmail &&
//         existingRequest.originalShiftStartTime &&
//         existingRequest.originalShiftEndTime
//       ) {
//         sendShiftEditRejectedEmail({
//           employeeEmail,
//           employeeId: existingRequest.actualShift.employee.id, // Add this
//           branchId: existingRequest.actualShift.employee.branchId, // Add this
//           employeeName: employeeProfile.profileName,
//           managerName: managerProfile?.profileName || 'Manager',
//           companyName: existingRequest.actualShift?.employee?.branch?.name || 'Your Company',
//           shiftDate: existingRequest.originalShiftStartTime,
//           originalStartTime: existingRequest.originalShiftStartTime,
//           originalEndTime: existingRequest.originalShiftEndTime,
//           requestedStartTime: existingRequest.disputedShiftStartTime,
//           requestedEndTime: existingRequest.disputedShiftEndTime,
//           rejectionReason: cleanResolutionNote,
//           branchName: existingRequest.actualShift?.employee?.branch?.name || 'Unknown Branch',
//           breakDisputes: breakDisputes.filter((b) => b.requestedStart && b.requestedEnd),
//         }).catch((emailError) => {
//           console.error('Failed to send shift edit rejected email:', emailError);
//         });
//       }

//       const employeeId = existingRequest.actualShift?.employee?.id;

//       const updatedShiftEdits = employeeId
//         ? await EmployeeDataUtil.employeeShiftEdits(employeeId)
//         : null;

//       const totalDuration = Date.now() - startTime;

//       res.status(200).json({
//         success: true,
//         message: 'Shift edit request rejected successfully',
//         data: updatedShiftEdits,
//       });
//     } catch (error) {
//       const totalDuration = Date.now() - startTime;

//       if (error instanceof AppError) {
//         console.error(`${logPrefix} ❌ Handled AppError after ${totalDuration}ms:`, {
//           message: error.message,
//           statusCode: error.statusCode,
//           editRequestId: req.params['editRequestId'],
//         });

//         res.status(error.statusCode).json({
//           success: false,
//           message: error.message,
//         });

//         return;
//       }

//       console.error(`${logPrefix} 🔥 Unexpected error after ${totalDuration}ms:`, {
//         error,
//         message: error instanceof Error ? error.message : 'Unknown error',
//         stack: error instanceof Error ? error.stack : undefined,
//         editRequestId: req.params['editRequestId'],
//         body: req.body,
//       });

//       res.status(500).json({
//         success: false,
//         message: 'Internal server error',
//       });
//     }
//   };
// }

// export const shiftEditRejectController = new ShiftEditRejectController();

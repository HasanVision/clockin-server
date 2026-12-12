// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { AppError } from '../../../components/calendar/error-handler';
// import { getManagerId } from '../../../utils/manager';
// import { EmployeeDataUtil } from '../../employmentDetails/getData/getEmployeeData';
// import { sendShiftEditApprovedEmail } from './sendShiftEditApprovedEmail';
// import { safeParam } from '../../../../express-helpers';

// class ShiftEditApproveController {
//   public approveShiftEditRequest = async (req: Request, res: Response): Promise<void> => {
//     const startTime = Date.now();
//     const logPrefix = `[ShiftEditController][approveShiftEditRequest][${new Date().toISOString()}]`;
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

//       if (!profileId) {
//         throw new AppError('Unauthorized: User not authenticated', 401);
//       }

//       if (!editRequestId) {
//         throw new AppError('Shift edit request ID is required', 400);
//       }

//       const managerId = await getManagerId(profileId);

//       if (!managerId) {
//         throw new AppError('Only managers can approve shift edit requests', 403);
//       }

//       // Get the request first to have data for email
//       const existingRequest = await prisma.shiftEditRequest.findUnique({
//         where: { id: editRequestId },
//         include: {
//           actualShift: {
//             include: {
//               employee: {
//                 include: {
//                   branch: {
//                     select: {
//                       id: true,
//                       name: true,
//                     },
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
//           `Cannot approve request that is already ${existingRequest.editStatus.toLowerCase()}`,
//           400,
//         );
//       }

//       const result = await prisma.$transaction(async (tx) => {
//         const updatedShift = await tx.actualShift.update({
//           where: { id: existingRequest.actualShiftId },
//           data: {
//             startTime: existingRequest.disputedShiftStartTime!,
//             endTime: existingRequest.disputedShiftEndTime,
//             updatedAt: new Date(),
//           },
//         });

//         const updatedBreaks = [];

//         for (const breakDispute of existingRequest.ShiftEditBreakDispute) {
//           if (!breakDispute.breakId) {
//             console.warn(`${logPrefix} ⚠️ Skipping break dispute without breakId`, {
//               breakDisputeId: breakDispute.id,
//             });
//             continue;
//           }

//           const updatedBreak = await tx.actualBreak.update({
//             where: { id: breakDispute.breakId },
//             data: {
//               startBreakTime: breakDispute.disputedStart!,
//               endBreakTime: breakDispute.disputedEnd,
//               updatedAt: new Date(),
//             },
//           });

//           updatedBreaks.push(updatedBreak);

//           await tx.shiftEditBreakDispute.update({
//             where: { id: breakDispute.id },
//             data: {
//               editStatus: 'APPROVED',
//               adjustedStart: breakDispute.disputedStart,
//               adjustedEnd: breakDispute.disputedEnd,
//             },
//           });
//         }

//         const resolvedRequest = await tx.shiftEditRequest.update({
//           where: { id: editRequestId },
//           data: {
//             editStatus: 'APPROVED',
//             resolvedById: managerId,
//             resolutionNote: cleanResolutionNote,
//             resolvedAt: new Date(),
//             adjustedStartTime: existingRequest.disputedShiftStartTime,
//             adjustedEndTime: existingRequest.disputedShiftEndTime,
//           },
//         });

//         return {
//           shiftEditRequest: resolvedRequest,
//           updatedShift,
//           updatedBreaks,
//           employeeId: existingRequest.actualShift.employeeId,
//         };
//       });

//       // Send email notification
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

//       // Format break disputes for email
//       const breakDisputes = existingRequest.ShiftEditBreakDispute.map((dispute, index) => {
//         const matchingBreak = existingRequest.actualShift?.actualBreaks?.[index];
//         return {
//           breakName: matchingBreak?.breakName || `Break ${index + 1}`,
//           originalStart: dispute.originalStart,
//           originalEnd: dispute.originalEnd,
//           approvedStart: dispute.disputedStart,
//           approvedEnd: dispute.disputedEnd,
//         };
//       });

//       if (
//         employeeEmail &&
//         existingRequest.originalShiftStartTime &&
//         existingRequest.originalShiftEndTime
//       ) {
//         sendShiftEditApprovedEmail({
//           employeeEmail,
//           employeeId: existingRequest.actualShift.employee.id,
//           branchId: existingRequest.actualShift.employee.branch.id,
//           employeeName: employeeProfile.profileName,
//           managerName: managerProfile?.profileName || 'Manager',
//           companyName: existingRequest.actualShift?.employee?.branch?.name || 'Your Company',
//           shiftDate: existingRequest.originalShiftStartTime,
//           originalStartTime: existingRequest.originalShiftStartTime,
//           originalEndTime: existingRequest.originalShiftEndTime,
//           approvedStartTime: existingRequest.disputedShiftStartTime,
//           approvedEndTime: existingRequest.disputedShiftEndTime,
//           approvalNote: cleanResolutionNote,
//           branchName: existingRequest.actualShift?.employee?.branch?.name || 'Unknown Branch',
//           breakDisputes: breakDisputes.filter((b) => b.approvedStart && b.approvedEnd),
//         }).catch((emailError) => {
//           console.error('Failed to send shift edit approved email:', emailError);
//         });
//       }

//       const updatedShiftEdits = result.employeeId
//         ? await EmployeeDataUtil.employeeShiftEdits(result.employeeId)
//         : null;

//       const totalDuration = Date.now() - startTime;

//       res.status(200).json({
//         success: true,
//         message: 'Shift edit request approved successfully',
//         data: updatedShiftEdits,
//       });
//     } catch (error) {
//       const totalDuration = Date.now() - startTime;

//       if (error instanceof AppError) {
//         console.error(`${logPrefix} ❌ Handled AppError after ${totalDuration}ms`, {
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

//       console.error(`${logPrefix} 🔥 Unexpected error after ${totalDuration}ms`, {
//         error,
//         message: error instanceof Error ? error.message : 'Unknown error',
//         stack: error instanceof Error ? error.stack : undefined,
//         editRequestId: req.params['editRequestId'],
//         body: req.body,
//       });

//       res.status(500).json({
//         success: false,
//         message: 'Failed to approve shift edit request',
//       });
//     }
//   };
// }

// export const shiftEditApproveController = new ShiftEditApproveController();

// import { getPrisma } from 'src/db/prisma.service';
// import { RequestHandler } from 'express';
// import { getManagerId } from '../../../utils/manager';
// import { sendEmploymentStatusUpdateEmail } from './employment-status-email';
// import { safeParam } from '../../../../express-helpers';

// // ─── Helper: Deactivate previous employment status ───────────────
// async function deactivatePreviousStatus(employeeId: string) {
//   const prisma = await getPrisma();
//   await prisma.employeeEmploymentStatus.updateMany({
//     where: {
//       employeeId,
//       isActive: true,
//     },
//     data: {
//       isActive: false,
//       updatedAt: new Date(),
//     },
//   });
// }

// async function deactivateEmploymentType(employeeId: string) {
//   const prisma = await getPrisma();
//   await prisma.employeeEmploymentType.updateMany({
//     where: {
//       employeeId,
//       isActive: true,
//     },
//     data: {
//       isActive: false,
//       updatedAt: new Date(),
//       endBy: new Date(),
//     },
//   });
// }

// // ─── Helper: Create new employment status entry ──────────────────────────
// async function createEmploymentStatusEntry(
//   employeeId: string,
//   branchId: string,
//   employmentStatusId: number,
//   reason: string | null,
//   changedBy: string,
// ) {
//   const prisma = await getPrisma();
//   const result = await prisma.employeeEmploymentStatus.create({
//     data: {
//       employeeId,
//       employmentStatusId,
//       branchId,
//       updatedByManagerId: changedBy,
//       reason: reason || null,
//       isActive: true,
//       createdAt: new Date(),
//     },
//   });

//   return result;
// }

// // ─── Helper: Get employment status details ───────────────────────────────
// async function getEmploymentStatusDetails(statusId: number) {
//   const prisma = await getPrisma();
//   const status = await prisma.employmentStatus.findUnique({
//     where: { id: statusId },
//   });

//   return status;
// }

// // ─── Helper: Archive current pay data if status is not "Active" ──────────
// async function archivePayDataIfNeeded(employeeId: string, statusId: number) {
//   const prisma = await getPrisma();
//   await prisma.employeePayData.updateMany({
//     where: {
//       employeeId,
//       status: 'CURRENT',
//     },
//     data: {
//       status: 'HISTORICAL',
//       canceledOn: new Date(),
//     },
//   });
// }

// // ─── Helper: Deactivate active shift structure ───────────────────────────
// async function deactivateShiftStructure(employeeId: string, managerId: string) {
//   const prisma = await getPrisma();
//   const activeStructure = await prisma.employeeShiftTemplate.findFirst({
//     where: {
//       employeeId,
//       isActive: true,
//     },
//   });

//   if (activeStructure) {
//     await prisma.employeeShiftTemplate.update({
//       where: { id: activeStructure.id },
//       data: {
//         isActive: false,
//         canceledOn: new Date(),
//       },
//     });

//     await prisma.employeeShiftTemplateHistory.create({
//       data: {
//         employeeShiftTemplateId: activeStructure.id,
//         notes: 'Employment status changed',
//         reason: 'Status update',
//         managerId,
//       },
//     });
//   }
// }

// // ─── Helper: Send email notification to employee only ────────────────────
// async function sendStatusUpdateEmailToEmployee(
//   employee: any,
//   oldStatus: any,
//   newStatus: any,
//   reason: string | null,
//   managerName: string,
//   locale: string,
// ) {
//   try {
//     // Get employee profile details
//     const prisma = await getPrisma();
//     const employeeProfile = await prisma.profile.findUnique({
//       where: { id: employee.profileId },
//       select: {
//         profileName: true,
//         user: {
//           select: {
//             UserEmail: { where: { type: 'PRIMARY' }, select: { email: true } },
//             firstName: true,
//             lastName: true,
//           },
//         },
//       },
//     });

//     // Get branch details
//     const branch = await prisma.branch.findUnique({
//       where: { id: employee.branchId },
//       select: { name: true },
//     });

//     const employeeEmail = employeeProfile?.user?.UserEmail?.[0]?.email;

//     if (!employeeEmail) {
//       console.warn('[sendStatusUpdateEmailToEmployee] ⚠️ No email found for employee');
//       return;
//     }

//     // Send email ONLY to employee
//     await sendEmploymentStatusUpdateEmail({
//       to: employeeEmail,
//       recipientName:
//         employeeProfile?.profileName ||
//         `${employeeProfile?.user?.firstName} ${employeeProfile?.user?.lastName}`,
//       oldStatus: oldStatus?.status || 'Active',
//       newStatus: newStatus.status,
//       reason: reason,
//       updatedBy: managerName,
//       branchName: branch?.name || 'N/A',
//       date: new Date(),
//       locale: (locale as any) || 'en',
//     });
//   } catch (error) {
//     console.error('[sendStatusUpdateEmailToEmployee] ❌ Failed to send email:', error);
//     // Don't throw - email failure shouldn't stop the status update
//   }
// }

// // ─── Helper: Get manager name ────────────────────────────────────────────
// async function getManagerName(profileId: string): Promise<string> {
//   const prisma = await getPrisma();
//   const managerProfile = await prisma.profile.findUnique({
//     where: { id: profileId },
//     select: {
//       profileName: true,
//       user: {
//         select: {
//           firstName: true,
//           lastName: true,
//         },
//       },
//     },
//   });

//   return (
//     managerProfile?.profileName ||
//     `${managerProfile?.user?.firstName} ${managerProfile?.user?.lastName}`.trim() ||
//     'System Administrator'
//   );
// }

// // ─── Main Controller ─────────────────────────────────────────────────────
// export const updateEmploymentStatus: RequestHandler = async (req, res) => {
//   const employeeId = safeParam(req.params['employeeId']);
//   const profileId = req.profileId;
//   const { employmentStatusId, reason } = req.body;
//   const locale = req.locale || 'en';
//   const prisma = await getPrisma();
//   if (!employeeId) {
//     res.status(400).json({
//       success: false,
//       message: 'BusemployeeIdiness ID is required',
//     });
//     return;
//   }
//   try {
//     const managerId = await getManagerId(profileId);
//     const managerName = await getManagerName(profileId);
//     const employee = await prisma.employee.findFirst({
//       where: { id: employeeId },
//       select: {
//         id: true,
//         branchId: true,
//         profileId: true,
//       },
//     });

//     if (!employee) {
//       console.warn('[updateEmploymentStatus] ❌ Employee not found');
//       return res.status(404).json({
//         success: false,
//         error: 'Employee not found',
//       });
//     }

//     if (!employee.branchId) {
//       console.warn('[updateEmploymentStatus] ❌ Missing branchId');
//       return res.status(400).json({
//         success: false,
//         error: 'Branch ID is required',
//       });
//     }

//     const employeeProfile = await prisma.profile.findUnique({
//       where: { id: employee.profileId },
//       select: { profileRole: true, id: true },
//     });

//     if (employeeProfile?.profileRole === 'OWNER') {
//       console.warn('[updateEmploymentStatus] ❌ Cannot change status of business owner');
//       return res.status(403).json({
//         success: false,
//         error: 'Business owners cannot have their employment status modified',
//       });
//     }

//     if (employmentStatusId !== 1) {
//       await prisma.profile.update({
//         where: { id: employeeProfile?.id },
//         data: {
//           profileStatus: 'INACTIVE',
//         },
//       });
//     }

//     // Get current status for history
//     const currentStatus = await prisma.employeeEmploymentStatus.findFirst({
//       where: { employeeId, isActive: true },
//       select: { employmentStatusId: true },
//     });

//     await prisma.employee.update({
//       where: { id: employeeId },
//       data: { isActive: false },
//     });

//     // Get current status details for email
//     const currentStatusDetails = currentStatus?.employmentStatusId
//       ? await getEmploymentStatusDetails(currentStatus.employmentStatusId)
//       : null;

//     await deactivatePreviousStatus(employeeId);

//     await deactivateEmploymentType(employeeId);
//     // Create new employment status entry
//     const newStatus = await createEmploymentStatusEntry(
//       employeeId,
//       employee.branchId,
//       employmentStatusId,
//       reason || null,
//       managerId,
//     );

//     // Get new status details
//     const statusDetails = await getEmploymentStatusDetails(employmentStatusId);

//     // Archive pay data if status is not Active
//     await archivePayDataIfNeeded(employeeId, employmentStatusId);

//     // Deactivate shift structure if status is not Active
//     if (employmentStatusId !== 1) {
//       await deactivateShiftStructure(employeeId, managerId);
//     }

//     // ✅ Send email notification ONLY to employee (not manager)
//     await sendStatusUpdateEmailToEmployee(
//       employee,
//       currentStatusDetails,
//       statusDetails,
//       reason,
//       managerName,
//       locale,
//     );

//     const response = {
//       success: true,
//       message: 'Employment status updated successfully',
//       data: {
//         employmentStatus: {
//           id: newStatus.id,
//           statusId: employmentStatusId,
//           statusName: statusDetails?.status,
//           description: statusDetails?.description,
//           reason: reason || null,
//           updatedAt: newStatus.updatedAt,
//         },
//       },
//     };

//     return res.status(200).json(response);
//   } catch (error) {
//     console.error('\n==============================');
//     console.error('[updateEmploymentStatus] ❌ FATAL ERROR');
//     console.error('==============================');
//     console.error('[updateEmploymentStatus] Error details:', {
//       employeeId,
//       profileId,
//       error: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//     });
//     console.error('==============================\n');

//     return res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       details: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };

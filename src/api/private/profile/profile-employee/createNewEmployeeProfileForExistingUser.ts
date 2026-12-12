// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getBusinessNameByBranchId } from '../../utils/getBusinessId';
// import { getBranchManagers } from '../../utils/manager';
// import { notificationService } from '../../components/notifications/setup/notification-setup';
// import crypto from 'crypto';

// export const newEmployeeAcceptedInvitation: RequestHandler = async (
//   req: Request,
//   res: Response,
// ) => {
//   const userId = req.userId;
//   const timezone = req.timezone;
//   const { token } = req.body;

//   try {
//     const prisma = await getPrisma();
//     const userData = await prisma.user.findUnique({
//       where: { id: userId },
//     });

//     if (!userData || !userData.firstName) {
//       console.warn('⚠️ [Step 1] User validation failed:', {
//         userExists: !!userData,
//         hasFirstName: userData?.firstName ? true : false,
//         userId,
//       });
//       res.status(400).json({ message: 'User or user first name not found.' });
//       return;
//     }

//     const branch = await prisma.employeeInvitationToken.findUnique({
//       where: { token, status: 'PENDING' },
//       select: { branchId: true },
//     });

//     if (!branch?.branchId) {
//       console.warn('⚠️ [Step 2] Invalid or already used token:', {
//         token,
//         found: !!branch,
//         branchId: branch?.branchId,
//       });
//       res.status(400).json({ message: 'Branch not found for this token.' });
//       return;
//     }

//     const businessName = (await getBusinessNameByBranchId(branch.branchId)) ?? 'N/A';

//     const newProfile = await prisma.profile.create({
//       data: {
//         userId: userData.id,
//         profileName: `${userData.firstName} - ${userData.lastName} - ${businessName}`,
//         isEmployee: true,
//         profileRole: 'EMPLOYEE',
//       },
//     });

//     await prisma.profileShiftNotificationSettings.create({
//       data: {
//         profileId: newProfile.id,
//       },
//     });

//     await prisma.userPreference.update({
//       where: { userId },
//       data: {
//         selectedProfileId: newProfile.id,
//       },
//     });

//     const newEmployee = await prisma.employee.create({
//       data: {
//         profileId: newProfile.id,
//         branchId: branch.branchId,
//       },
//     });

//     const employmentStatus = await prisma.employeeEmploymentStatus.create({
//       data: {
//         employeeId: newEmployee.id,
//         branchId: branch.branchId,
//         employmentStatusId: 1,
//         reason: 'Accepted the invitation, initial profile',
//         isActive: true,
//       },
//     });

//     await prisma.employeeInvitationToken.update({
//       where: { token },
//       data: { status: 'ACCEPTED' },
//     });

//     try {
//       await prisma.notificationRecipient.update({
//         where: {
//           token_recipientId: {
//             token,
//             recipientId: userId,
//           },
//         },
//         data: {
//           readAt: new Date(),
//         },
//       });
//     } catch (notificationError) {
//       console.warn('⚠️ [Step 10] Could not mark notification as read (may not exist):', {
//         token,
//         userId,
//         error: notificationError instanceof Error ? notificationError.message : 'Unknown error',
//       });
//     }

//     try {
//       await notifyManagersAboutNewEmployee(branch.branchId, userData, businessName, newEmployee.id);
//     } catch (notificationError) {
//       console.error('❌ [Step 11] Failed to notify managers (non-critical, continuing):', {
//         branchId: branch.branchId,
//         employeeId: newEmployee.id,
//         error: notificationError instanceof Error ? notificationError.message : 'Unknown error',
//       });
//       // Don't fail the whole operation if notification fails
//     }

//     res.status(201).json({
//       success: true,
//       message: '✅ New employment profile created successfully.',
//       data: {
//         profileId: newProfile.id,
//         employeeId: newEmployee.id,
//         branchId: branch.branchId,
//       },
//     });
//   } catch (error) {
//     console.error('❌ [newEmployeeAcceptedInvitation] Fatal error occurred:', {
//       userId,
//       token: token ? 'present' : 'missing',
//       errorType: error instanceof Error ? error.constructor.name : typeof error,
//       errorMessage: error instanceof Error ? error.message : 'Unknown error',
//       errorStack: error instanceof Error ? error.stack : undefined,
//       timestamp: new Date().toISOString(),
//     });

//     // Log additional context for Prisma errors
//     if (error && typeof error === 'object' && 'code' in error) {
//       console.error('🔍 [Error Details] Prisma error code:', (error as any).code);
//       console.error('🔍 [Error Details] Prisma error meta:', (error as any).meta);
//     }

//     res.status(500).json({
//       message: 'Internal server error.',
//       error:
//         process.env['NODE_ENV'] === 'development'
//           ? error instanceof Error
//             ? error.message
//             : 'Unknown error'
//           : undefined,
//     });
//   }
// };
// export async function notifyManagersAboutNewEmployee(
//   branchId: string,
//   userData: any,
//   businessName: string,
//   employeeId: string,
// ): Promise<void> {
//   try {
//     const managers = await getBranchManagers(branchId);

//     if (managers.length === 0) {
//       return;
//     }

//     const employeeName = `${userData.firstName} ${userData.lastName}`;
//     const token = crypto.randomUUID();
//     await Promise.all(
//       managers.map(async (manager) => {
//         try {
//           await notificationService.sendNotification(
//             'EMPLOYEE_JOINED',
//             {
//               employeeName,
//               employeeId,
//               businessName,
//               branchId,
//               joinDate: new Date().toISOString(),
//             },
//             {
//               senderUserId: userData.id,
//               token: token,
//             },
//           );
//         } catch (notificationError) {
//           console.error(`❌ Failed to notify manager ${manager.id}:`, notificationError);
//         }
//       }),
//     );
//   } catch (error) {
//     console.error('❌ Failed to send manager notifications:', error);
//   }
// }

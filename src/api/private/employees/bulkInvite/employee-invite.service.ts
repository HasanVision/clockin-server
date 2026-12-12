// // apps/backend/src/services/employee-invite.service.ts

// import { getPrisma } from 'src/db/prisma.service';
// import { generateBTEInvitationToken } from '../tokens/generateEmployeeInviteToken';
// import {
//   EmployeeInvitePayload,
//   notificationService,
// } from '../../components/notifications/setup/notification-setup';
// import { ExistingUserInvitationEmail, sendBTEinvitationEmail } from '../../../mail/invitations';
// import { Locale } from '../../branch/Manager/payScheduleLocalization';

// export interface InviteResult {
//   email: string;
//   status: 'success' | 'failed' | 'skipped' | 'partial_success';
//   message: string;
//   token?: string;
// }

// export class EmployeeInviteService {
//   async inviteSingleEmployee(
//     email: string,
//     branchId: string,
//     managerId: string,
//     businessName: string,

//     currentUserEmails: string[],
//     locale: Locale,
//   ): Promise<InviteResult> {
//     try {
//       const prisma = await getPrisma();
//       // Skip self-invitation
//       if (currentUserEmails.includes(email)) {
//         return { email, status: 'skipped', message: 'Cannot invite yourself' };
//       }

//       const existingUser = await prisma.userEmail.findUnique({
//         where: { email },
//         select: { email: true, user: true },
//       });

//       if (existingUser) {
//         return await this.handleExistingUser(
//           existingUser,
//           email,
//           branchId,
//           managerId,
//           businessName,
//         );
//       } else {
//         return await this.handleNewUser(email, branchId, managerId, locale);
//       }
//     } catch (error) {
//       return { email, status: 'failed', message: 'Internal server error' };
//     }
//   }

//   private async handleExistingUser(
//     existingUser: any,
//     email: string,
//     branchId: string,
//     managerId: string,
//     businessName: string,
//   ): Promise<InviteResult> {
//     const prisma = await getPrisma();
//     const existingEmployee = await prisma.employee.findFirst({
//       where: {
//         profile: { userId: existingUser.user.id, profileStatus: 'ACTIVE' },
//         branchId: branchId,
//       },
//     });

//     if (existingEmployee) {
//       return {
//         email,
//         status: 'skipped',
//         message: 'Already an employee in this branch',
//       };
//     }

//     const invitation = await generateBTEInvitationToken(branchId, managerId, email);

//     await notificationService.sendNotification<EmployeeInvitePayload>(
//       'EMPLOYEE_INVITE',
//       {
//         token: invitation.token,
//         recipientUserId: existingUser.user.id,
//         businessName: businessName,
//         email: email,
//       },
//       { senderUserId: managerId, token: invitation.token },
//     );

//     try {
//       await ExistingUserInvitationEmail(
//         existingUser.email,
//         `${existingUser.user.firstName} ${existingUser.user.lastName}`,
//         businessName,
//         invitation.token,
//       );

//       return {
//         email,
//         status: 'success',
//         message: 'Existing user invited with token',
//         token: invitation.token,
//       };
//     } catch (emailError) {
//       return {
//         email,
//         status: 'partial_success',
//         message: 'Token generated but email failed',
//         token: invitation.token,
//       };
//     }
//   }

//   private async handleNewUser(
//     email: string,
//     branchId: string,
//     managerId: string,
//     locale: Locale,
//   ): Promise<InviteResult> {
//     const invitation = await generateBTEInvitationToken(branchId, managerId, email);
//     await sendBTEinvitationEmail(email, invitation.token, locale);

//     return {
//       email,
//       status: 'success',
//       message: 'Invitation sent to new user',
//       token: invitation.token,
//     };
//   }
// }

// export const employeeInviteService = new EmployeeInviteService();

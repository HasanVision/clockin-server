// import { RequestHandler } from 'express';

// import { getPrisma } from 'src/db/prisma.service';
// import { getBranchManagerId } from '../../utils/manager';
// import { employeeInviteService } from './employee-invite.service';
// import { Locale } from '../../branch/Manager/payScheduleLocalization';
// import { BulkInviteEmployeeSchema } from '../../../../zod';
// import { safeParam } from '../../../express-helpers';

// export const bulkInviteEmployees: RequestHandler = async (req, res) => {
//   const validation = BulkInviteEmployeeSchema.safeParse(req.body);
//   const userId = req.userId;
//   const profileId = req.profileId;
//   // const businessId = req.params['businessId'];
//   const prisma = await getPrisma();

//   const businessId = safeParam(req.params['businessId']);

//   const locale = req.locale as Locale;

//   if (!validation.success) {
//     return res.status(400).json({
//       message: 'Validation failed',
//       errors: validation.error.format(),
//     });
//   }

//   if (!userId) {
//     return res.status(401).json({ message: 'Authentication required' });
//   }

//   try {
//     const { emails, branchId } = validation.data;
//     const uniqueEmails = [...new Set(emails)];

//     // Get business info
//     const [business, currentUser] = await Promise.all([
//       prisma.business.findUnique({
//         where: { id: businessId },
//         select: { businessName: true },
//       }),
//       prisma.user.findUnique({
//         where: { id: userId },
//         select: { UserEmail: { select: { email: true } } },
//       }),
//     ]);

//     if (!currentUser) {
//       return res.status(404).json({ message: 'User not found' });
//     }

//     // Find emails that belong to business accounts
//     const usersWithBusiness = await prisma.user.findMany({
//       where: {
//         isBusiness: true,
//         UserEmail: {
//           some: {
//             email: {
//               in: uniqueEmails,
//             },
//           },
//         },
//       },
//       include: {
//         UserEmail: {
//           where: {
//             email: {
//               in: uniqueEmails,
//             },
//           },
//           select: {
//             email: true,
//           },
//         },
//       },
//     });

//     // Create a set of emails that belong to business accounts
//     const businessAccountEmails = new Set(
//       usersWithBusiness.flatMap((user) => user.UserEmail.map((userEmail) => userEmail.email)),
//     );

//     // Filter out emails that belong to business accounts
//     const eligibleEmails = uniqueEmails.filter((email) => !businessAccountEmails.has(email));

//     // Resolve branch and manager
//     let selectedBranchId = branchId;
//     if (!selectedBranchId) {
//       const branch = await prisma.branch.findFirst({
//         where: { business: { userId } },
//         select: { id: true },
//       });
//       if (!branch) {
//         return res.status(400).json({ message: 'No branch available' });
//       }
//       selectedBranchId = branch.id;
//     }

//     const managerId = await getBranchManagerId(selectedBranchId, profileId);
//     const currentUserEmails = currentUser.UserEmail.map((ue) => ue.email);

//     // Process invitations for eligible emails only
//     const results = await Promise.allSettled(
//       eligibleEmails.map((email) =>
//         employeeInviteService.inviteSingleEmployee(
//           email,
//           selectedBranchId,
//           managerId,
//           business?.businessName || 'Our Business',
//           currentUserEmails,
//           locale,
//         ),
//       ),
//     );

//     const formattedResults = results.map((result) =>
//       result.status === 'fulfilled'
//         ? result.value
//         : {
//             email: 'unknown',
//             status: 'failed',
//             message: 'Processing error',
//           },
//     );

//     // Add skipped results for business account emails
//     const businessAccountResults = Array.from(businessAccountEmails).map((email) => ({
//       email,
//       status: 'skipped',
//       message: 'User has a business account and cannot be invited as an employee',
//     }));

//     const allResults = [...formattedResults, ...businessAccountResults];

//     return res.status(200).json({
//       results: allResults,
//       summary: {
//         total: uniqueEmails.length,
//         invited: eligibleEmails.length,
//         skipped: businessAccountResults.length,
//       },
//     });
//   } catch (error) {
//     console.error('Bulk invitation failed:', error);
//     return res.status(500).json({
//       message: 'Internal server error',
//       error: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };

// export default bulkInviteEmployees;

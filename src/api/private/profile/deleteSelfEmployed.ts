// import type { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const deleteSelftEmployeedProfile: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const profileId = req.profileId;
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   try {
//     const userProfiles = await prisma.profile.findMany({
//       where: { userId },
//     });

//     if (userProfiles.length <= 1) {
//       console.warn('🚫 Preventing deletion — only one profile remains.');
//       res.status(400).json({
//         success: false,
//         message: 'Cannot delete your only profile. Users must have at least one profile.',
//       });
//       return;
//     }

//     // Get the profile details first to identify self-employed data
//     const profileToDelete = await prisma.profile.findUnique({
//       where: { id: profileId },
//       include: {
//         employee: {
//           include: {
//             branch: {
//               include: {
//                 business: true,
//               },
//             },
//             branchManager: true,
//           },
//         },
//       },
//     });

//     if (!profileToDelete) {
//       console.warn('⚠️ No profile found for deletion:', profileId);
//       res.status(200).json({
//         success: true,
//         prevented: true,
//         message: 'No profile was deleted because it does not exist.',
//       });
//       return;
//     }

//     await prisma.$transaction(async (tx) => {
//       const profileEmployee = profileToDelete.employee;

//       if (profileEmployee) {
//         const branchId = profileEmployee.branchId;

//         await tx.employeeEmploymentStatus.deleteMany({
//           where: { employeeId: profileEmployee.id },
//         });

//         await tx.employee.delete({
//           where: { id: profileEmployee.id },
//         });

//         if (branchId) {
//           await tx.branchManager.deleteMany({
//             where: { branchId },
//           });

//           await tx.overtimeRule.deleteMany({
//             where: { branchId },
//           });

//           await tx.paySchedule.deleteMany({
//             where: { branchId },
//           });

//           await tx.branchWeekend.deleteMany({
//             where: { branchId },
//           });

//           await tx.shiftTemplate.deleteMany({
//             where: { branchId },
//           });

//           await tx.branch.delete({
//             where: { id: branchId },
//           });
//         }
//       }

//       await tx.branchManager.deleteMany({
//         where: { profileId },
//       });

//       await tx.profileImage.deleteMany({
//         where: { profileId },
//       });

//       await tx.invitMyCompany.deleteMany({
//         where: { ivitedBy: profileId },
//       });

//       await tx.profile.delete({
//         where: { id: profileId },
//       });
//     });

//     const remainingProfiles = await prisma.profile.findMany({
//       where: { userId },
//     });

//     if (remainingProfiles.length > 0) {
//       const newSelectedProfileId = remainingProfiles[0].id;

//       let userPreference = await prisma.userPreference.findUnique({
//         where: { userId },
//       });

//       if (!userPreference) {
//         userPreference = await prisma.userPreference.create({
//           data: {
//             userId,
//             selectedProfileId: newSelectedProfileId,
//           },
//         });
//       } else {
//         // Update existing preference
//         await prisma.userPreference.update({
//           where: { userId },
//           data: { selectedProfileId: newSelectedProfileId },
//         });
//       }
//     }

//     const response = {
//       success: true,
//       message: 'Profile and all associated data deleted successfully.',
//       newSelectedProfileId: remainingProfiles[0]?.id || null,
//     };

//     console.dir(response, { depth: null, colors: true });
//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ [deleteSelftEmployeedProfile] Error:');
//     console.error(error instanceof Error ? error.stack : error);

//     res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

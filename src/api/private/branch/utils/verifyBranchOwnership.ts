// import { getPrisma } from 'src/db/prisma.service';

// /**
//  * Checks if a given user is the owner of a specific business.
//  * @param {string} userId - The ID of the user.
//  * @param {string} branchId - The ID of the user.
//  * @returns {Promise<boolean>} - Returns true if the profile is the business owner, otherwise false.
//  */

// export async function verifyBranchOwnership(userId: string, branchId: string) {
//   const prisma = await getPrisma();

//   const isOwner = await prisma.branch.findFirst({
//     where: {
//       id: branchId,
//       business: {
//         userId,
//       },
//     },
//     select: { id: true },
//   });

//   if (!isOwner) {
//     return {
//       success: false,
//       error: 'Access denied. Only business owners can update branches.',
//     };
//   }

//   return { success: true };
// }

// import { getPrisma } from 'src/db/prisma.service';

// export const getCurrentBranch = async (branchId: string) => {
//   try {
//     const prisma = await getPrisma();

//     const currentBranch = await prisma.branch.findUnique({
//       where: { id: branchId },
//     });

//     if (!currentBranch) {
//       throw new Error(`Branch with ID ${branchId} not found.`);
//     }

//     return currentBranch;
//   } catch (error) {
//     console.error('❌ Error fetching branch:', error);
//     throw error;
//   }
// };

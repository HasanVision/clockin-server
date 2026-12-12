// import { getPrisma } from 'src/db/prisma.service';

// export const getBusinessId = async (userId: string) => {
//   const prisma = await getPrisma();
//   const user = await prisma.user.findUnique({
//     where: { id: userId },
//     select: { business: { select: { id: true } } },
//   });

//   if (!user || !user.business || user.business.length === 0) {
//     return null;
//   }

//   const businessId = user.business[0].id;

//   return businessId;
// };

// export const getBusinessNameByBranchId = async (branchId: string): Promise<string | null> => {
//   const prisma = await getPrisma();
//   const buisnessName = await prisma.branch.findUnique({
//     where: { id: branchId },
//     select: { business: { select: { businessName: true } } },
//   });

//   if (!buisnessName?.business.businessName) {
//     console.warn('⚠️ No business Name found for selected Branch');
//     return null;
//   }

//   return buisnessName.business.businessName;
// };

// export const getBranchNameByBranchId = async (branchId: string): Promise<string | null> => {
//   const prisma = await getPrisma();
//   const branchName = await prisma.branch.findUnique({
//     where: { id: branchId },
//     select: { name: true },
//   });

//   if (!branchName) {
//     console.warn('⚠️ No business Name found for selected Branch');
//     return null;
//   }

//   return branchName.name;
// };

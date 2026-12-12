// import { getPrisma } from 'src/db/prisma.service';

// export const getBusinessIdByUserId = async (userId: string): Promise<string | null> => {
//   const prisma = await getPrisma();

//   const user = await prisma.user.findUnique({
//     where: { id: userId },
//     select: { business: { select: { id: true } } },
//   });
//   return user?.business[0].id || null;
// };

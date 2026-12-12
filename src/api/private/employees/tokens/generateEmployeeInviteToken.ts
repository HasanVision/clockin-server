// import * as crypto from 'crypto';
// import { getPrisma } from 'src/db/prisma.service';

// export const generateBTEInvitationToken = async (
//   branchId: string,
//   managerId: string,
//   email: string,
// ) => {
//   try {
//     const prisma = await getPrisma();
//     const existingToken = await prisma.employeeInvitationToken.findFirst({
//       where: { email },
//     });

//     if (existingToken) {
//       await prisma.employeeInvitationToken.delete({
//         where: { id: existingToken.id },
//       });
//     }
//     const token = crypto.randomUUID();
//     const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

//     const newToken = await prisma.employeeInvitationToken.create({
//       data: {
//         managerId,
//         branchId,
//         token,
//         email,
//         expiresAt,
//         status: 'PENDING',
//       },
//     });

//     return newToken;
//   } catch (error) {
//     console.error('Error in generateBTEInvitationToken:', error);
//     throw new Error('Could not generate magic verification token. Please try again later.');
//   }
// };

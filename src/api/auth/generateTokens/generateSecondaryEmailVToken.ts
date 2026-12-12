// import crypto from 'crypto';
// import { db } from '../../../prisma/db';

// export const generateRecoveryEmailVToken = async (
//   userId: string,
//   email: string,
// ): Promise<string> => {
//   try {
//     const token = crypto.randomInt(100_000, 1_000_000).toString();
//     const expires = new Date(Date.now() + 3600 * 1000); // 1 hour

//     // 1. Read: findUnique on a non-unique filter → .where(...).first()
//     const existingToken = await db.orm.public.BusToken
//       .where({ userId, tokenType: 'SECONDARY_EMAIL_VERIFICATION' })
//       .first();

//     if (existingToken) {
//       // 2. Delete: prisma.model.delete({ where }) → .where(...).delete()
//       await db.orm.public.BusToken
//         .where({ id: existingToken.id })
//         .delete();
//     }

//     // 3. Create: prisma.model.create({ data }) → .create({ ...data })
//     const newToken = await db.orm.public.BusToken.create({
//       email,
//       userId,
//       token,
//       expiresAt: expires,
//       tokenType: 'SECONDARY_EMAIL_VERIFICATION',
//     });

//     return newToken.token;
//   } catch (error) {
//     console.error(
//       'Error generating secondary email verification token:',
//       error,
//     );
//     throw new Error('Failed to generate secondary email verification token');
//   }
// };
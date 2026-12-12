// import * as crypto from 'crypto';
// import { db } from '../../../prisma/db';

// export const generateMagicOTBToken = async (userId: string, email: string) => {
//   try {
//     const token = crypto.randomInt(100_000, 1_000_000).toString();
//     const expiresAt = new Date(Date.now() + 3600 * 1000); // 1 hour

//     // findFirst({ where }) → .where(...).first()
//     const existingToken = await db.orm.public.BusToken
//       .where({
//         email,
//         tokenType: 'EMAIL_VERIFICATION',
//       })
//       .first();

//     if (existingToken) {
//       // delete({ where }) → .where(...).delete()
//       await db.orm.public.BusToken
//         .where({ id: existingToken.id })
//         .delete();
//     }

//     // create({ data }) → .create({...})
//     const newToken = await db.orm.public.BusToken.create({
//       userId,
//       token,
//       email,
//       tokenType: 'EMAIL_VERIFICATION',
//       expiresAt,
//     });

//     return newToken;
//   } catch (error) {
//     console.error('Error generating magic verification token:', error);
//     throw new Error('Could not generate magic verification token. Please try again later.');
//   }
// };
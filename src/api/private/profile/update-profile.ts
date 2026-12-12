// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { ProfileUpdateSchema } from '../../../zod';
// import { pusherServer } from '../../../../server/pusher';

// export const updateProfile: RequestHandler = async (req, res) => {
//   const userId = req.userId;
//   const profileId = req.profileId;
//   const prisma = await getPrisma();
//   if (!profileId) {
//     throw new Error('Profile ID is unexpectedly undefined');
//   }

//   const validation = ProfileUpdateSchema.safeParse(req.body);

//   if (!validation.success) {
//     res.status(400).json({
//       error: 'Invalid update data',
//       details: validation.error.flatten(),
//       allowedFields: Object.keys(ProfileUpdateSchema.shape),
//     });
//     return;
//   }

//   try {
//     const profile = await prisma.profile.findFirst({
//       where: { id: profileId, userId },
//     });

//     if (!profile) {
//       res.status(404).json({ error: 'Profile not found or not owned by user' });
//       return;
//     }

//     const updatedProfile = await prisma.profile.update({
//       where: { id: profileId },
//       data: validation.data,
//       select: {
//         profileName: true,
//         updatedAt: true,
//       },
//     });

//     pusherServer.events.triggerProfileUpdate(profileId, updatedProfile);

//     // 5. Return success
//     res.status(200).json({
//       profile: updatedProfile,
//     });
//   } catch (error) {
//     console.error('Profile update error:', error);
//     res.status(500).json({
//       error: 'Internal server error',
//       details: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//     return;
//   }
// };

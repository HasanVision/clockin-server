// import { RequestHandler } from 'express';

// import { getPrisma } from 'src/db/prisma.service';
// import { pusherServer } from '../../../../../server/pusher';

// export const updateProfileImage: RequestHandler = async (req, res) => {
//   const { profileImageUrl } = req.body;

//   const profileId = req.profileId;
//   const prisma = await getPrisma();
//   if (!profileId) {
//     throw new Error('Profile ID is unexpectedly undefined');
//   }

//   try {
//     await prisma.profileImage.updateMany({
//       where: {
//         profileId,
//         isActive: true,
//       },
//       data: { isActive: false },
//     });

//     const newImage = await prisma.profileImage.create({
//       data: {
//         profile: { connect: { id: profileId } },
//         fileName: profileImageUrl.split('/').pop()?.split('?')[0] || '',
//         fileType: 'image/*', //   BUG: temporary
//         url: profileImageUrl,
//         isActive: true,
//       },
//     });

//     pusherServer.events.triggerProfileImageUpdate(profileId, profileImageUrl);

//     res.json(newImage);
//   } catch (error) {
//     console.error('Error updating profile image:', error);
//     res.status(500).json({ error: 'Failed to update profile image.' });
//   }
// };

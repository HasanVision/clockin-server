// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const fetchProfileDetails: RequestHandler = async (req, res): Promise<void> => {
//   const profileId = req.profileId;

//   try {
//     const prisma = await getPrisma();
//     const profile = await prisma.profile.findUnique({
//       where: { id: profileId },
//       include: {
//         profileImage: {
//           where: { isActive: true },
//           select: { url: true },
//           take: 1,
//         },
//         employee: true,
//       },
//     });

//     if (!profile) {
//       res.status(404).json({ error: 'Profile not found' });
//       return;
//     }

//     const response = {
//       id: profile.id,
//       userId: profile.userId,
//       profileName: profile.profileName,

//       createdAt: profile.createdAt,
//       updatedAt: profile.updatedAt,
//       status: profile.profileStatus,
//       profileImageUrl: profile.profileImage[0]?.url || null,
//       employee: profile.employee || null,
//     };

//     res.status(200).json(
//       { profile: response }, // Single URL instead of array
//     );
//   } catch (error) {
//     console.error('Error fetching profile details:', error);
//     res.status(500).json({
//       message: 'Failed to fetch profile details',
//       error: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };

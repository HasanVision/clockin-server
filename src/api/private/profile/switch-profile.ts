// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { generateTokens } from '../../auth/utils/authTokens';

// export const switchProfile: RequestHandler = async (req, res): Promise<void> => {
//   // Validate request body
//   const { profileId } = req.body;
//   const prisma = await getPrisma();
//   if (!profileId || typeof profileId !== 'string') {
//     console.warn('[switchProfile] Invalid profile ID in request:', {
//       receivedProfileId: profileId,
//       type: typeof profileId,
//       fullBody: req.body,
//     });
//     res.status(400).json({ error: 'Invalid profile ID' });
//     return;
//   }

//   const userId = req.userId;

//   if (!userId) {
//     console.warn('[switchProfile] Authentication failure - missing user ID in auth data', {
//       session: req.session,
//     });
//     res.status(401).json({ error: 'User not authenticated' });
//     return;
//   }

//   try {
//     // Verify the profile belongs to the user
//     const profileExists = await prisma.profile.findFirst({
//       where: {
//         id: profileId,
//         userId: userId,
//       },
//       select: { id: true },
//     });

//     if (!profileExists) {
//       console.warn('[switchProfile] Profile not found or access denied', {
//         userId,
//         requestedProfileId: profileId,
//         existingProfiles: await prisma.profile.findMany({
//           where: { userId },
//           select: { id: true },
//         }),
//       });
//       res.status(403).json({ error: 'Profile not found or access denied' });
//       return;
//     }

//     // Update user preference in database
//     await prisma.userPreference.update({
//       where: { userId },
//       data: { selectedProfileId: profileId },
//     });

//     // Update session data
//     if (req.session) {
//       req.session.selectedProfileId = profileId;

//       await new Promise<void>((resolve, reject) => {
//         req.session.save((err) => {
//           if (err) {
//             console.error('[switchProfile] Error saving session:', {
//               error: err,
//               sessionId: req.sessionID,
//               userId,
//             });
//             reject(err);
//           } else {
//             resolve();
//           }
//         });
//       });
//     } else {
//       console.warn('[switchProfile] No session found in request');
//     }

//     const { accessToken, refreshToken } = generateTokens(userId, profileId);

//     // Set cookies with new tokens
//     res.cookie('auth_token', accessToken, {
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//       maxAge: 15 * 60 * 1000, // 15 minutes
//     });

//     res.cookie('refresh_token', refreshToken, {
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//       maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
//     });

//     res.status(200).json({
//       message: 'Profile switched successfully',
//       newProfileId: profileId,
//       accessToken: '***', // Log placeholder instead of actual token
//       refreshToken: '***', // Log placeholder instead of actual token
//     });
//   } catch (error) {
//     console.error('[switchProfile] Error switching profile:', {
//       error: error instanceof Error ? error.message : error,
//       stack: error instanceof Error ? error.stack : undefined,
//       userId,
//       profileId,
//       timestamp: new Date().toISOString(),
//       sessionState: req.session,
//     });

//     res.status(500).json({
//       message: 'Failed to switch profile',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

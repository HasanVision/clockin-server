// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const dismissSetupBannerController: RequestHandler = async (req, res) => {
//   try {
//     const prisma = await getPrisma();
//     const profileId = req.profileId;

//     if (!profileId) {
//       res.status(401).json({
//         success: false,
//         message: 'Unauthorized',
//       });
//       return;
//     }

//     const onboardingState = await prisma.onboardingState.upsert({
//       where: { profileId },
//       update: {
//         setupBannerDismissedAt: new Date(),
//       },
//       create: {
//         profileId,
//         loginCount: 1,
//         setupBannerDismissedAt: new Date(),
//       },
//     });

//     res.status(200).json({
//       success: true,
//       onboardingState: {
//         id: onboardingState.id,
//         profileId: onboardingState.profileId,
//         firstSeenAt: onboardingState.firstSeenAt.toISOString(),
//         lastSeenAt: onboardingState.lastSeenAt.toISOString(),
//         loginCount: onboardingState.loginCount,
//         setupBannerDismissedAt: onboardingState.setupBannerDismissedAt?.toISOString() ?? null,
//       },
//     });
//   } catch (error: any) {
//     console.error('❌ [dismissSetupBannerController] Error:', error);

//     res.status(500).json({
//       success: false,
//       message: 'Failed to dismiss setup banner',
//       error: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };

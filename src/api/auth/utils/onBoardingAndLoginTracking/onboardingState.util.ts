// // import { db } from '../../../../prisma/db';

// // export class OnboardingStateUtil {
// //   static async trackProfileLogin(profileId: string) {
// //     return db.transaction(async (tx) => {
// //       // profileId is unique on OnboardingState, so .first({ profileId }) is valid
// //       const existing = await tx.orm.public.OnboardingState
// //         .first({ profileId });

// //       if (existing) {
// //         return tx.orm.public.OnboardingState
// //           .where({ profileId })
// //           .update({
// //             loginCount: existing.loginCount + 1,
// //             lastSeenAt: new Date(),
// //           });
// //       }

// //       return tx.orm.public.OnboardingState
// //         .create({
// //           profileId,
// //           loginCount: 1,
// //           lastSeenAt: new Date(),
// //         });
// //     });
// //   }
// // }

// // onboardingState.util.ts
// import { db } from '../../../../prisma/db';

// export class OnboardingStateUtil {
//   static async trackProfileLogin(profileId: string) {
//     return db.transaction(async (tx) => {
//       const existing = await tx.orm.public.OnboardingState
//         .first({ profileId });

//       if (existing) {
//         const updated = await tx.orm.public.OnboardingState
//           .where({ profileId })
//           .update({
//             loginCount: existing.loginCount + 1,
//             lastSeenAt: new Date(),
//           });

//         if (!updated) {
//           throw new Error(`Failed to update onboarding state for profile ${profileId}`);
//         }
//         return updated;
//       }

//       return tx.orm.public.OnboardingState.create({
//         profileId,
//         loginCount: 1,
//         firstSeenAt: new Date(),   // ← was missing in earlier version
//         lastSeenAt: new Date(),
//       });
//     });
//   }
// }
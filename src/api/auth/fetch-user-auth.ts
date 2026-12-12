// import type { RequestHandler } from 'express';
// import { db } from '../../prisma/db';
// import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util.js';
// import type { VerifyAuthResponse } from '../../zod';

// const verifyAuth: RequestHandler = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const timezone = req.timezone;
//     const usrCountry = req.country;
//     const localeUser = req.signedCookies;
//     const acceptLanguage = req.geo?.acceptLanguage;
//     const cookie = req.cookies;
//     const countryRegion = req.geo?.countryRegion;

//     const locale = req.locale;

//     const anonymousSessionId =
//       (req.headers['x-anonymous-id'] as string) ||
//       req.body?.anonymousId ||
//       req.cookies?.['visitor_session_id'];

//     // findUnique with non-unique filter ({id, status}) → .where(...).first()
//     // Complex select with nested filtered relations → .select(flat...).include(nested...)
//     const user = await db.orm.public.User
//       .where({ id: userId, status: 'ACTIVE' })
//       .select('id', 'firstName', 'lastName', 'status', 'isBusiness', 'accountType')
//       .include('business', (b) =>
//         b
//           .limit(1)
//           .select(
//             'isSelfEmployed',
//             'id',
//             'isCompleted',
//             'businessName',
//             'businessDescription',
//             'registrationNo',
//             'dateOfRegistration',
//             'currencyLockedAt',
//             'currency',
//           )
//           .include('businessLogo', (logo) =>
//             logo.where({ isActive: true }).take(1).select('url'),
//           )
//           .include('country', (c) => c.select('code', 'name')),
//       )
//       .first();

//     if (!user) {
//       return res.status(404).json({ message: 'User not found' });
//     }

//     if (anonymousSessionId) {
//       try {
//         // visitorSessionId is unique → .first({ visitorSessionId })
//         const existingConsent = await db.orm.public.VisitorConsent
//           .first({ visitorSessionId: anonymousSessionId });

//         if (existingConsent) {
//           await db.orm.public.VisitorConsent
//             .where({ visitorSessionId: anonymousSessionId })
//             .update({
//               userId: user.id,
//               updatedAt: new Date(),
//             });
//         }
//       } catch (consentError) {
//         console.error('[verifyAuth] Failed to link anonymous session to user:', consentError);
//       }
//     }

//     // findMany → .where({...}).all()
//     const userProfiles = await db.orm.public.Profile
//       .where({ userId: user.id })
//       .all();

//     if (userProfiles.length === 0) {
//       return res.status(404).json({ message: 'No profiles found for user' });
//     }

//     // userId is unique on UserPreference → .first({ userId })
//     let userPreference = await db.orm.public.UserPreference
//       .first({ userId: user.id });

//     if (!userPreference) {
//       userPreference = await db.orm.public.UserPreference.create({
//         userId: user.id,
//         selectedProfileId: userProfiles[0].id,
//         updatedAt: new Date(), // remove if @default(now()) in schema
//       });
//     }

//     const selectedProfileExists = userProfiles.some(
//       (profile) => profile.id === userPreference!.selectedProfileId,
//     );
//     if (!selectedProfileExists) {
//       await db.orm.public.UserPreference
//         .where({ userId: user.id })
//         .update({
//           selectedProfileId: userProfiles[0].id,
//           updatedAt: new Date(), // remove if @default(now()) in schema
//         });
//       userPreference.selectedProfileId = userProfiles[0].id;
//     }

//     const [manager] = await Promise.all([
//       db.orm.public.BranchManager
//         .where({
//           profileId: userPreference.selectedProfileId,
//           managerStatus: 'ACTIVE',
//         })
//         .first(),
//     ]);

//     const [selectedProfile, profileEmployee, activeProfileImage] = await Promise.all([
//       db.orm.public.Profile.first({ id: userPreference.selectedProfileId }),
//       db.orm.public.Employee.first({ profileId: userPreference.selectedProfileId }),
//       db.orm.public.ProfileImage
//         .where({
//           profileId: userPreference.selectedProfileId,
//           isActive: true,
//         })
//         .select('url')
//         .first(),
//     ]);

//     if (!selectedProfile || !profileEmployee) {
//       return res.status(404).json({
//         message: 'Selected profile or employee record not found',
//         details: {
//           selectedProfile: !!selectedProfile,
//           profileEmployee: !!profileEmployee,
//         },
//       });
//     }

//     const onboardingState = await OnboardingStateUtil.trackProfileLogin(
//       userPreference.selectedProfileId,
//     );


//     if (timezone && timezone !== 'UTC') {
//       // timezone.name is unique → .where({name}).select('id').first()
//       const timezoneRecord = await db.orm.public.Timezone
//         .where({ name: timezone })
//         .select('id')
//         .first();

//       if (timezoneRecord && selectedProfile.timezoneId !== timezoneRecord.id) {
//         // Fire-and-forget — preserve the promise chain
//         db.orm.public.Profile
//           .where({ id: selectedProfile.id })
//           .update({
//             timezoneId: timezoneRecord.id,
//             updatedAt: new Date(),
//           })
//           .catch((error) => {
//             console.error('[verifyAuth] Failed to update profile timezone silently:', error);
//           });
//       }

//       let localeUpdated = false;
//       if (locale && selectedProfile.locale !== locale) {
//         try {
//           await db.orm.public.Profile
//             .where({ id: selectedProfile.id })
//             .update({
//               locale: locale,
//               updatedAt: new Date(),
//             });
//           localeUpdated = true;
//         } catch (error) {
//           console.error('[verifyAuth] Failed to update locale:', error);
//         }
//       }
//     }

//     const primaryBusiness = user.business[0];
//     const responseData: VerifyAuthResponse = {
//       user: {
//         id: user.id,
//         firstName: user.firstName,
//         lastName: user.lastName,
//         isBusiness: user.isBusiness,
//         accountType: user.accountType,
//         status: user.status,
//       },
//       onboardingState: {
//         id: onboardingState.id,
//         profileId: onboardingState.profileId,
//         setupBannerDismissedAt: onboardingState.setupBannerDismissedAt?.toISOString() ?? null,
//       },
//       business: primaryBusiness
//         ? {
//             id: primaryBusiness.id,
//             isCompleted: primaryBusiness.isCompleted,
//             logoUrl: primaryBusiness.businessLogo[0]?.url,
//             businessName: primaryBusiness.businessName,
//             businessDescription: primaryBusiness.businessDescription,
//             registrationNo: primaryBusiness.registrationNo,
//             dateOfRegistration: primaryBusiness.dateOfRegistration,
//             currency: primaryBusiness.currency,
//             country: primaryBusiness.country,
//             currencyLockedAt: primaryBusiness.currencyLockedAt,
//           }
//         : null,
//       manager: manager
//         ? {
//             id: manager.id,
//             isOwner: manager.isOwner,
//             isSelfEmployed: manager.isSelfEmployed,
//           }
//         : null,
//       profile: {
//         ...selectedProfile,
//         profileImage: activeProfileImage?.url,
//       },
//       employee: {
//         id: profileEmployee?.id,
//       },
//     };

//     return res.status(200).json(responseData);
//   } catch (error) {
//     console.error('Error fetching profile:', error);
//     return res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       code: 'INTERNAL_ERROR_AUTH',
//     });
//   }
// };

// export default verifyAuth;
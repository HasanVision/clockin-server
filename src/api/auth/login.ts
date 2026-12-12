// import type { RequestHandler, Request, Response } from 'express';
// import bcrypt from 'bcryptjs';
// import { db } from '../../prisma/db';

// import { generateMagicOTBToken } from './generateTokens/generateVerificationToken';
// import { checkEmailVerified } from './generateTokens/isEmailVerified';
// import { generateTokens } from './utils/authTokens';

// import { sendMagicLinkEmail } from '../mail/auth/sendMagicLinkEmail';
// import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util';
// import type { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
// import type { LoginResponse } from 'src/zod';

// const login: RequestHandler = async (req: Request, res: Response) => {
//   const { email, password } = req.body;
//   const locale = req.locale as Locale;

//   if (!email || !password) {
//     return res.status(400).json({
//       error: 'Email and password required',
//       code: 'MISSING_CREDENTIALS',
//     });
//   }

//   try {
    
//     // Find user email - case insensitive
//     const normalizedEmail = email.toLowerCase().trim();
//    const findEmail = await db.orm.public.UserEmail.first({ email: normalizedEmail });

//     // Check if email exists
//     if (!findEmail) {
//       // Use bcrypt compare with fake hash to prevent timing attacks
//       await bcrypt.compare(password, '$2a$10$fakehashforsecurity');
//       return res.status(401).json({
//         error: 'Invalid email or password',
//         code: 'INVALID_CREDENTIALS',
//       });
//     }

//     // Check if email is verified
//     if (findEmail.verifiedAt === null) {
//       // Generate and send magic link for verification
//       const token = await generateMagicOTBToken(findEmail.userId, normalizedEmail);
//       await sendMagicLinkEmail(normalizedEmail, token.token, locale);

//       return res.status(403).json({
//         error: 'Email not verified. A verification link has been sent to your email.',
//         code: 'EMAIL_NOT_VERIFIED',
//         email: normalizedEmail,
//       });
//     }

//     // Find user by userId from email record
// const user = await db.orm.public.User
//   .where({ id: findEmail.userId })   // findEmail could be null — guard first!
//   .select(
//     'id',
//     'firstName',
//     'password',
//     'lastName',
//     'status',
//     'isBusiness',
//     'accountType',
//   )
//   .include('business', (b) =>
//     b
//       .limit(1)
//       .select(
//         'isSelfEmployed',
//         'id',
//         'isCompleted',
//         'businessName',
//         'businessDescription',
//         'registrationNo',
//         'dateOfRegistration',
//         'currencyLockedAt',
//         'currencyCode',
//       )
//       .include('businessLogo', (logo) =>
//         logo.where({ isActive: true }).limit(1).select('url'),
//       )
//       .include('country', (c) => c.select('code', 'name')),
//   )
//   .first();

//     // Check if user exists (should always exist if email exists, but double-check)
//     if (!user) {
//       await bcrypt.compare(password, '$2a$10$fakehashforsecurity');
//       return res.status(401).json({
//         error: 'Invalid email or password',
//         code: 'INVALID_CREDENTIALS',
//       });
//     }

//     // Check email verification (alternative check)
//     if (!(await checkEmailVerified(normalizedEmail))) {
//       const token = await generateMagicOTBToken(user.id, normalizedEmail);
//       await sendMagicLinkEmail(normalizedEmail, token.token, locale);
//       return res.status(403).json({
//         error: 'Email verification required. A new verification link has been sent.',
//         code: 'EMAIL_NOT_VERIFIED',
//         email: normalizedEmail,
//       });
//     }

//     // Verify password
//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(401).json({
//         error: 'Invalid email or password',
//         code: 'INVALID_CREDENTIALS',
//       });
//     }

//     // Get all profiles for the user
//    const profiles = await db.orm.public.Profile
//   .where({ userId: user.id })
//   .all();

//     if (profiles.length === 0) {
//       return res.status(404).json({
//         error: 'No profiles found for user. Please contact support.',
//         code: 'NO_PROFILES_FOUND',
//       });
//     }

// const userPreference =
//   (await db.orm.public.UserPreference.first({ userId: user.id })) ??
//   (await db.orm.public.UserPreference.create({
//     userId: user.id,
//     selectedProfileId: profiles[0]!.id,
//     updatedAt: new Date(), // remove if @default(now()) is in schema
//   }));

// //   if (!userPreference) {
// //   userPreference = await db.orm.public.UserPreference.create({
// //     userId: user.id,
// //     selectedProfileId: profiles[0]!.id,
// //     updatedAt: new Date(), // remove if @default(now()) is in schema
// //   });
// // }

// // Verify selected profile exists
// let selectedProfile = await db.orm.public.Profile
//   .first({ id: userPreference.selectedProfileId });

// //    if (!selectedProfile) {
// //   userPreference = await db.orm.public.UserPreference
// //     .where({ userId: user.id })
// //     .update({
// //       selectedProfileId: profiles[0]!.id,
// //       updatedAt: new Date(), // remove if @default(now()) is in schema
// //     });
// //   selectedProfile = profiles[0]!;
// // }

// const [profileEmployee, manager, activeProfileImage] = await Promise.all([
//   db.orm.public.Employee.first({ profileId: userPreference.selectedProfileId }),
//   db.orm.public.BranchManager
//     .where({
//       profileId: userPreference.selectedProfileId,
//       managerStatus: 'ACTIVE',
//     })
//     .first(),
//   db.orm.public.ProfileImage
//     .where({
//       profileId: userPreference.selectedProfileId,
//       isActive: true,
//     })
//     .select('url')
//     .first(),
// ]);

//     // Check if employee profile exists
//     if (!profileEmployee) {
//       console.warn(
//         'Missing employee profile for user:',
//         user.id,
//         'profile:',
//         userPreference.selectedProfileId,
//       );
//       return res.status(404).json({
//         error: 'Employee profile not found. Please contact support.',
//         code: 'EMPLOYEE_PROFILE_NOT_FOUND',
//       });
//     }

//     // Generate tokens
//     const { accessToken, refreshToken } = generateTokens(user.id, userPreference.selectedProfileId);

//     // Set HTTP-only cookies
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

//     // Set session data if using sessions
//     if (req.session) {
//       req.session.userId = user.id;
//       req.session.selectedProfileId = userPreference.selectedProfileId;
//     }

//     const primaryBusiness = user.business[0];

//     const onboardingState = await OnboardingStateUtil.trackProfileLogin(
//       userPreference.selectedProfileId,
//     );
//     // Construct response
//     const responseData: LoginResponse = {
//       token: {
//         userId: user.id,
//         selectedProfileId: userPreference.selectedProfileId,
//       },
//       refreshToken: refreshToken,
//       data: {
//         user: {
//           id: user.id,
//           firstName: user.firstName,
//           lastName: user.lastName,
//           accountType: user.accountType,
//           isBusiness: user.isBusiness,
//           status: user.status,
//         },
//         onboardingState: {
//           id: onboardingState.id,
//           profileId: onboardingState.profileId,

//           setupBannerDismissedAt: onboardingState.setupBannerDismissedAt?.toISOString() ?? null,
//         },
//         business: primaryBusiness
//           ? {
//               id: primaryBusiness.id,
//               isCompleted: primaryBusiness.isCompleted,
//               logoUrl: primaryBusiness.businessLogo[0]?.url,
//               businessName: primaryBusiness.businessName,
//               businessDescription: primaryBusiness.businessDescription,
//               registrationNo: primaryBusiness.registrationNo,
//               dateOfRegistration: primaryBusiness.dateOfRegistration,
//               currencyCode: primaryBusiness.currencyCode,
//               country: primaryBusiness.country,
//               currencyLockedAt: primaryBusiness.currencyLockedAt,
//             }
//           : null,
//         manager: manager
//           ? {
//               id: manager.id,
//               isOwner: manager.isOwner,
//               isSelfEmployed: manager.isSelfEmployed,
//             }
//           : null,
//         profile: {
//           ...selectedProfile,
//           profileImage: activeProfileImage?.url,
//         },
//         employee: {
//           id: profileEmployee.id,
//         },
//       },
//     };

//     return res.status(200).json(responseData);
//   } catch (error: any) {
//     console.error('Login error:', error);

//     // Handle specific Prisma errors
//     if (error.code === 'P2025') {
//       return res.status(404).json({
//         error: 'User not found',
//         code: 'USER_NOT_FOUND',
//       });
//     }

//     return res.status(500).json({
//       error: 'Internal server error',
//       code: 'SERVER_ERROR',
//       message: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };

// export default login;

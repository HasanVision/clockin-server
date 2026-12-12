// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { generateTokens } from './utils/authTokens';

// import { createDefaultWeekend } from '../private/branch/Manager/weekend/createDefaultWeekend';

// import { createPaySchedulesForBranch } from '../private/employees/utils/createPaySchedulesForBranch';
// import { createDefaultEmploymentType } from './defaultEmploymentType';
// import { createDefaultShiftTemplate } from './defaultShift';
// import { assignDefaultShiftToEmployee } from './assignDefaultShiftToEmployee';
// import { createDefaultEmployeePayData } from './createDefaultEmployeePayData';
// import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util';
// import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
// import { LoginResponse } from '../../zod';

// export const ERROR_CODES = {
//   TOKEN_REQUIRED: 'TOKEN_REQUIRED',
//   TOKEN_NOT_FOUND: 'TOKEN_NOT_FOUND',
//   TOKEN_EXPIRED: 'TOKEN_EXPIRED',
//   USER_NOT_FOUND: 'USER_NOT_FOUND',
//   PROFILE_NOT_FOUND: 'PROFILE_NOT_FOUND',
//   PREFERENCE_NOT_FOUND: 'PREFERENCE_NOT_FOUND',
//   INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
//   SERVER_ERROR: 'SERVER_ERROR',
//   DEFAULT_SETUP_FAILED: 'DEFAULT_SETUP_FAILED',
// } as const;

// const validateOTP: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   const { token } = req.body;
//   const timezone = req.timezone;
//   const prisma = await getPrisma();

//   const countryCode = req.country;
//   const locale = req.locale as Locale;

//   if (!token) {
//     console.error('Validation failed: Token is missing');
//     res.status(400).json({ success: false, message: 'Token is required.' });
//     return;
//   }

//   try {
//     const otpRecord = await prisma.busToken.findFirst({
//       where: { token },
//     });

//     if (!otpRecord) {
//       console.warn('OTP not found or already used:', token);
//       res.status(400).json({
//         success: false,
//         message: 'OTP not found or already used.',
//         code: ERROR_CODES.TOKEN_REQUIRED,
//       });
//       return;
//     }

//     if (otpRecord.expiresAt < new Date()) {
//       console.warn('OTP has expired:', otpRecord.expiresAt);
//       res.status(400).json({
//         success: false,
//         message: 'OTP has expired.',
//         code: ERROR_CODES.TOKEN_NOT_FOUND,
//       });
//       return;
//     }

//     const verifyingEmail = await prisma.userEmail.update({
//       where: { email: otpRecord.email },
//       data: { verifiedAt: new Date() },
//       select: { userId: true },
//     });

//     const user = await prisma.user.findUnique({
//       where: { id: verifyingEmail.userId },
//       select: {
//         id: true,
//         firstName: true,

//         password: true,
//         lastName: true,
//         status: true,
//         accountType: true,
//         isBusiness: true,
//         business: {
//           take: 1,
//           select: {
//             id: true,
//             isActive: true,
//             Branches: { select: { id: true } },
//             isCompleted: true,
//             businessName: true,
//             isSelfEmployed: true,
//             businessDescription: true,
//             registrationNo: true,
//             dateOfRegistration: true,
//             currencyLockedAt: true,
//             businessLogo: {
//               where: { isActive: true },
//               take: 1,
//               select: { url: true },
//             },
//             currency: true,
//             country: { select: { code: true, name: true } },
//           },
//         },
//       },
//     });

//     if (!user) {
//       res.status(401).json({
//         success: false,
//         error: 'Invalid credentials',
//         code: ERROR_CODES.USER_NOT_FOUND,
//       });
//       return;
//     }
//     await prisma.busToken.delete({ where: { token } });

//     const profile = await prisma.profile.findFirst({
//       where: { userId: user.id },
//       select: { id: true },
//     });

//     if (!profile) {
//       res.status(404).json({
//         success: false,
//         message: 'Profile not found',
//         code: ERROR_CODES.PROFILE_NOT_FOUND,
//       });
//       return;
//     }

//     const [userPreference, profileEmployee, manager] = await Promise.all([
//       prisma.userPreference.findFirst({
//         where: { userId: user.id },
//       }),
//       prisma.employee.findUnique({
//         where: { profileId: profile.id },
//       }),
//       prisma.branchManager.findFirst({
//         where: { profileId: profile.id, managerStatus: 'ACTIVE' },
//       }),
//     ]);

//     if (!userPreference || !profileEmployee) {
//       res.status(403).json({
//         success: false,
//         message: 'User preference not found',
//         code: ERROR_CODES.PREFERENCE_NOT_FOUND,
//       });
//       return;
//     }

//     try {
//       const branchId = user.business?.[0]?.Branches?.[0]?.id;

//       if (!branchId) {
//         console.error('No branch ID found');
//       } else {
//         await createPaySchedulesForBranch(branchId);
//         await createDefaultWeekend(branchId);
//         await createDefaultEmploymentType(profileEmployee.id, locale, manager?.id);
//         await createDefaultShiftTemplate(branchId, timezone, locale);

//         await assignDefaultShiftToEmployee(profileEmployee.id, branchId);
//         await createDefaultEmployeePayData(profileEmployee.id, branchId, countryCode, timezone);
//       }
//     } catch (error) {
//       console.error('Error in default creation functions:', error);
//     }
//     const { accessToken, refreshToken } = generateTokens(
//       verifyingEmail.userId,
//       userPreference?.selectedProfileId,
//     );

//     res.cookie('auth_token', accessToken, {
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//       maxAge: 15 * 60 * 1000,
//     });

//     res.cookie('refresh_token', refreshToken, {
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//       // path: '/api/auth/refresh', // Only sent to refresh endpoint
//     });

//     if (req.session) {
//       req.session.userId = verifyingEmail.userId;
//       req.session.selectedProfileId = userPreference?.selectedProfileId;
//     }
//     const primaryBusiness = user.business[0];

//     const selectedProfile = await prisma.profile.findUnique({
//       where: { id: userPreference.selectedProfileId },
//     });

//     if (!selectedProfile) {
//       res.status(404).json({ message: 'Selected profile not found' });
//       return;
//     }

//     const onboardingState = await OnboardingStateUtil.trackProfileLogin(
//       userPreference.selectedProfileId,
//     );
//     const responseData: LoginResponse = {
//       token: {
//         userId: user.id,
//         selectedProfileId: userPreference?.selectedProfileId,
//       },

//       refreshToken: refreshToken,
//       data: {
//         user: {
//           id: user.id,
//           firstName: user.firstName,
//           isBusiness: user.isBusiness,
//           lastName: user.lastName,
//           accountType: user.accountType,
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
//               currency: primaryBusiness.currency,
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
//         profile: selectedProfile,
//         employee: {
//           id: profileEmployee?.id,
//         },
//       },
//     };
//     res.status(200).json(responseData);
//     return;
//   } catch (error) {
//     console.error('Error verifying OTP:', error);
//     res.status(500).json({
//       success: false,
//       message: 'An unexpected error occurred. Please try again later.',
//     });
//   }
// };

// export default validateOTP;

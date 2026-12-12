// import { Request, RequestHandler, Response } from 'express';
// import bcrypt from 'bcryptjs';
// import { getPrisma } from 'src/db/prisma.service';
// import { generateUniqueProfileName } from './generateUniqueProfileName.js';
// import { generateTokens } from './utils/authTokens.js';
// import { notifyManagersAboutNewEmployee } from '../private/profile/profile-employee/createNewEmployeeProfileForExistingUser.js';
// import { OnboardingStateUtil } from './utils/onBoardingAndLoginTracking/onboardingState.util.js';
// import { LoginResponse, RegisterInviteInput } from '../../zod/index.js';

// // Validation schema
// const invitationRegisterSchema = {
//   token: (value: string) => {
//     if (!value || value.trim().length < 1) {
//       return 'Invitation token is required';
//     }
//     return null;
//   },
//   firstName: (value: string) => {
//     if (!value || value.trim().length < 2) {
//       return 'First name must be at least 2 characters';
//     }
//     if (value.length > 50) {
//       return 'First name must be less than 50 characters';
//     }
//     return null;
//   },
//   lastName: (value: string) => {
//     if (!value || value.trim().length < 2) {
//       return 'Last name must be at least 2 characters';
//     }
//     if (value.length > 50) {
//       return 'Last name must be less than 50 characters';
//     }
//     return null;
//   },
//   password: (value: string) => {
//     if (!value || value.length < 8) {
//       return 'Password must be at least 8 characters';
//     }
//     if (value.length > 100) {
//       return 'Password must be less than 100 characters';
//     }
//     return null;
//   },
// };

// const registerUserFromInvitation: RequestHandler = async (req: Request, res: Response) => {
//   const prisma = await getPrisma();

//   const { token, firstName, lastName, password } = req.body as RegisterInviteInput;
//   const timezone = req.timezone || 'UTC';

//   // Validate required fields
//   if (!token || !firstName || !lastName || !password) {
//     res.status(400).json({
//       success: false,
//       error: 'All fields are required',
//       code: 'MISSING_FIELDS',
//       fields: {
//         token: !token ? 'Invitation token is required' : null,
//         firstName: !firstName ? 'First name is required' : null,
//         lastName: !lastName ? 'Last name is required' : null,
//         password: !password ? 'Password is required' : null,
//       },
//     });
//     return;
//   }

//   // Trim and normalize input
//   const trimmedToken = token.trim();
//   const trimmedFirstName = firstName.trim();
//   const trimmedLastName = lastName.trim();
//   const trimmedPassword = password.trim();

//   // Validate field formats
//   const validationErrors = {
//     token: invitationRegisterSchema.token(trimmedToken),
//     firstName: invitationRegisterSchema.firstName(trimmedFirstName),
//     lastName: invitationRegisterSchema.lastName(trimmedLastName),
//     password: invitationRegisterSchema.password(trimmedPassword),
//   };

//   const hasErrors = Object.values(validationErrors).some((error) => error !== null);

//   if (hasErrors) {
//     res.status(400).json({
//       success: false,
//       error: 'Validation failed',
//       code: 'VALIDATION_ERROR',
//       fields: validationErrors,
//     });
//     return;
//   }

//   try {
//     const invitation = await prisma.employeeInvitationToken.findUnique({
//       where: { token: trimmedToken },
//     });

//     if (!invitation) {
//       res.status(404).json({
//         success: false,
//         error: 'Invitation not found',
//         code: 'INVITATION_NOT_FOUND',
//         message: 'Invalid invitation token. Please check the link or contact your employer.',
//       });
//       return;
//     }

//     if (new Date(invitation.expiresAt) < new Date()) {
//       res.status(410).json({
//         success: false,
//         error: 'Invitation expired',
//         code: 'INVITATION_EXPIRED',
//         message: 'This invitation has expired. Please contact your employer for a new invitation.',
//       });
//       return;
//     }

//     if (invitation.status !== 'PENDING') {
//       res.status(409).json({
//         success: false,
//         error: 'Invitation already used',
//         code: 'INVITATION_USED',
//         message:
//           invitation.status === 'ACCEPTED'
//             ? 'This invitation has already been accepted.'
//             : 'This invitation is no longer valid.',
//       });
//       return;
//     }

//     // Check if email already has an account
//     const existingEmail = await prisma.userEmail.findUnique({
//       where: { email: invitation.email },
//     });

//     if (existingEmail) {
//       res.status(409).json({
//         success: false,
//         error: 'Account already exists',
//         code: 'ACCOUNT_EXISTS',
//         message: 'An account with this email already exists. Please login instead.',
//         email: invitation.email,
//       });
//       return;
//     }

//     const hashedPassword = await bcrypt.hash(trimmedPassword, 12);
//     const uniqueProfileName = await generateUniqueProfileName(trimmedFirstName, trimmedLastName);

//     // Start transaction
//     const result = await prisma.$transaction(async (prisma) => {
//       const newUser = await prisma.user.create({
//         data: {
//           firstName: trimmedFirstName,
//           lastName: trimmedLastName,
//           profileName: uniqueProfileName,
//           password: hashedPassword,
//           accountType: 'INDEPENDENT',
//           isBusiness: false,
//         },
//       });

//       await prisma.userEmail.create({
//         data: {
//           email: invitation.email,
//           userId: newUser.id,
//           type: 'PRIMARY',
//           verifiedAt: new Date(), // Auto-verify since invited by employer
//         },
//       });

//       const newProfile = await prisma.profile.create({
//         data: {
//           userId: newUser.id,
//           profileName: `${trimmedFirstName} ${trimmedLastName}`,

//           profileRole: 'EMPLOYEE',
//         },
//       });

//       await prisma.profileShiftNotificationSettings.create({
//         data: {
//           profileId: newProfile.id,
//         },
//       });

//       const newEmployee = await prisma.employee.create({
//         data: {
//           profileId: newProfile.id,
//           branchId: invitation.branchId,
//         },
//       });

//       await prisma.userPreference.create({
//         data: {
//           userId: newUser.id,
//           selectedProfileId: newProfile.id,
//         },
//       });

//       await prisma.employeeInvitationToken.update({
//         where: { id: invitation.id },
//         data: { status: 'ACCEPTED' },
//       });

//       await prisma.employeeEmploymentStatus.create({
//         data: {
//           branchId: invitation.branchId,
//           employeeId: newEmployee.id,
//           employmentStatusId: 1,
//           createdAt: new Date(),
//           reason: 'Accepted invitation from employer',
//           isActive: true,
//         },
//       });

//       return { newUser, newProfile, newEmployee };
//     });

//     // Get user with business info
//     const user = await prisma.user.findUnique({
//       where: { id: result.newUser.id },
//       select: {
//         id: true,
//         firstName: true,
//         lastName: true,
//         status: true,
//         isBusiness: true,
//         accountType: true,
//         business: {
//           take: 1,
//           select: {
//             isSelfEmployed: true,
//             id: true,
//             isCompleted: true,
//             businessName: true,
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
//             country: {
//               select: {
//                 code: true,
//                 name: true,
//               },
//             },
//           },
//         },
//       },
//     });

//     if (!user) {
//       res.status(404).json({
//         success: false,
//         error: 'User not found',
//         code: 'USER_NOT_FOUND',
//         message: 'User registration completed but user data could not be retrieved.',
//       });
//       return;
//     }

//     const profile = await prisma.profile.findFirst({
//       where: { userId: user.id },
//     });

//     if (!profile) {
//       res.status(404).json({
//         success: false,
//         error: 'Profile not found',
//         code: 'PROFILE_NOT_FOUND',
//         message: 'Profile creation failed.',
//       });
//       return;
//     }

//     const primaryBusiness = user.business[0];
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
//       res.status(500).json({
//         success: false,
//         error: 'User setup incomplete',
//         code: 'SETUP_INCOMPLETE',
//         message: 'User account setup was not completed properly.',
//       });
//       return;
//     }

//     const selectedProfile = await prisma.profile.findUnique({
//       where: { id: userPreference.selectedProfileId },
//     });

//     if (!selectedProfile) {
//       res.status(500).json({
//         success: false,
//         error: 'Profile selection failed',
//         code: 'PROFILE_SELECTION_FAILED',
//         message: 'Could not select user profile.',
//       });
//       return;
//     }

//     // Generate tokens
//     const { accessToken, refreshToken } = generateTokens(
//       result.newUser.id,
//       userPreference.selectedProfileId,
//     );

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
//       req.session.userId = result.newUser.id;
//       req.session.selectedProfileId = userPreference.selectedProfileId;
//     }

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
//           isBusiness: user.isBusiness,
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
//           id: profileEmployee.id,
//         },
//       },
//     };

//     // Notify managers about new employee (fire and forget)
//     try {
//       await notifyManagersAboutNewEmployee(
//         invitation.branchId,
//         user,
//         primaryBusiness?.businessName || 'Our Business',
//         result.newEmployee.id,
//       );
//     } catch (notificationError) {
//       console.warn('⚠️ Failed to notify managers:', notificationError);
//       // Don't fail the registration if notification fails
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Registration successful! Welcome to the team.',
//       code: 'INVITATION_REGISTRATION_SUCCESS',
//       ...responseData,
//     });
//   } catch (error: any) {
//     console.error('❌ Error during invitation registration:', error);

//     // Handle specific Prisma errors
//     if (error.code === 'P2002') {
//       // Unique constraint violation
//       res.status(409).json({
//         success: false,
//         error: 'Account already exists',
//         code: 'ACCOUNT_EXISTS',
//         message: 'An account with this email already exists.',
//       });
//       return;
//     }

//     if (error.code === 'P2003') {
//       // Foreign key constraint violation
//       res.status(400).json({
//         success: false,
//         error: 'Invalid data reference',
//         code: 'INVALID_REFERENCE',
//         message: 'There was an issue with the invitation data.',
//       });
//       return;
//     }

//     if (error.code === 'P2025') {
//       // Record not found
//       res.status(404).json({
//         success: false,
//         error: 'Related data not found',
//         code: 'RELATED_DATA_NOT_FOUND',
//         message: 'Some required data for registration is missing.',
//       });
//       return;
//     }

//     // Generic database errors
//     if (error.code?.startsWith('P')) {
//       res.status(500).json({
//         success: false,
//         error: 'Database error',
//         code: 'DATABASE_ERROR',
//         message: 'There was a problem with the database operation.',
//       });
//       return;
//     }

//     // Generic server error
//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       code: 'SERVER_ERROR',
//       message: 'An unexpected error occurred while completing your registration.',
//       ...(process.env['NODE_ENV'] === 'development' && {
//         debug: error.message,
//       }),
//     });
//   }
// };

// export default registerUserFromInvitation;

// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { createPaySchedulesForBranch } from '../employees/utils/createPaySchedulesForBranch';
// import { createDefaultWeekend } from '../branch/Manager/weekend/createDefaultWeekend';
// import { sendInviteMyCompany } from '../../mail/inviteMyCompany';

// export const createSelfEmployedProfile: RequestHandler = async (req, res) => {
//   const userId = req.userId;
//   const timezone = req.timezone;
//   const countryCode = req.country;
//   const prisma = await getPrisma();
//   if (!userId) {
//     console.warn('⚠️ [createSelfEmployedProfile] Missing user ID');
//     return res.status(401).json({
//       error: 'User ID is required',
//     });
//   }

//   const profileData = req.body;

//   if (!profileData?.profileName?.trim()) {
//     console.warn('⚠️ [createSelfEmployedProfile] Missing profile name');
//     return res.status(400).json({
//       error: 'Profile name is required',
//     });
//   }

//   try {
//     const getCurrencyFromCountryCode = await prisma.country.findUnique({
//       where: { code: countryCode },
//       select: { currencyCode: true },
//     });

//     const currencyCodeId = getCurrencyFromCountryCode?.currencyCode;

//     const result = await prisma.$transaction(
//       async (tx) => {
//         const user = await tx.user.findUnique({
//           where: { id: userId },
//           select: { firstName: true, lastName: true },
//         });

//         if (!user) {
//           console.error('❌ [Transaction 2.1] User not found:', userId);
//           throw new Error('User not found');
//         }

//         const createProfile = await tx.profile.create({
//           data: {
//             userId,
//             profileName: profileData.profileName.trim(),
//             profileRole: 'SELFEMPLOYED',
//             isEmployee: false,
//             profileStatus: 'ACTIVE',
//             description: profileData.description,
//           },
//         });

//         await tx.profileShiftNotificationSettings.create({
//           data: {
//             profileId: createProfile.id,
//           },
//         });

//         await tx.userPreference.upsert({
//           where: { userId },
//           update: {
//             selectedProfileId: createProfile.id,
//           },
//           create: {
//             userId,
//             selectedProfileId: createProfile.id,
//           },
//         });

//         const createBusiness = await tx.business.create({
//           data: {
//             userId,
//             isActive: true,
//             businessName: 'SELF_EMPLOYEED',
//             isSelfEmployed: true,
//             profileId: createProfile.id,
//             currencyCode: currencyCodeId,
//           },
//         });

//         const getTimezones = await prisma.timezone.findUnique({
//           where: { name: timezone },
//           select: { id: true },
//         });

//         const selfEmployedOffice = await tx.branch.create({
//           data: {
//             name: `SELFEMPLOYED`,
//             isPrimary: true,
//             businessId: createBusiness.id,
//             timezoneId: getTimezones?.id,
//           },
//         });

//         if (profileData.companyName && profileData.email) {
//           await tx.invitMyCompany.create({
//             data: {
//               companyName: profileData.companyName,
//               email: profileData.email,
//               ivitedBy: createProfile.id,
//             },
//           });
//         }

//         await tx.overtimeRule.create({
//           data: { branchId: selfEmployedOffice.id },
//         });

//         await tx.branchManager.create({
//           data: {
//             branchId: selfEmployedOffice.id,
//             profileId: createProfile.id,
//             isOwner: true,
//             managerStatus: 'ACTIVE',
//             isSelfEmployed: true,
//           },
//         });

//         const newEmployee = await tx.employee.create({
//           data: {
//             branchId: selfEmployedOffice.id,
//             profileId: createProfile.id,
//           },
//         });

//         await tx.employeeEmploymentStatus.create({
//           data: {
//             employeeId: newEmployee.id,
//             branchId: selfEmployedOffice.id,
//             employmentStatusId: 1,
//             reason: 'Initial account creation',
//             isActive: true,
//           },
//         });

//         return {
//           profile: createProfile,
//           user,
//           branch: selfEmployedOffice,
//         };
//       },
//       {
//         maxWait: 5000,
//         timeout: 10000,
//       },
//     );

//     try {
//       await createPaySchedulesForBranch(result.branch.id);
//     } catch (payScheduleError) {
//       console.error('❌ [Step 3] Failed to create pay schedules:', {
//         branchId: result.branch.id,
//         error: payScheduleError instanceof Error ? payScheduleError.message : 'Unknown error',
//       });
//       // Don't fail the entire request
//     }

//     try {
//       await createDefaultWeekend(result.branch.id);
//     } catch (weekendError) {
//       console.error('❌ [Step 4] Failed to create default weekend:', {
//         branchId: result.branch.id,
//         error: weekendError instanceof Error ? weekendError.message : 'Unknown error',
//       });
//       // Don't fail the entire request
//     }

//     // Step 5: Send invitation email if needed
//     if (profileData.companyName && profileData.email) {
//       try {
//         const fullName = createFullName(result.user.firstName, result.user.lastName);

//         await sendInviteMyCompany(profileData.email, profileData.companyName, fullName);
//       } catch (emailError) {
//         console.error('❌ [Step 5] Failed to send invitation email:', {
//           email: profileData.email,
//           companyName: profileData.companyName,
//           error: emailError instanceof Error ? emailError.message : 'Unknown error',
//           errorStack: emailError instanceof Error ? emailError.stack : undefined,
//         });
//         // Don't fail the entire request if email fails
//       }
//     }

//     return res.status(201).json({
//       success: true,
//       data: result.profile,
//       message: 'Self-employed profile created successfully',
//     });
//   } catch (error) {
//     console.error('❌ [createSelfEmployedProfile] Fatal error occurred:', {
//       userId,
//       profileName: profileData?.profileName,
//       errorType: error instanceof Error ? error.constructor.name : typeof error,
//       errorMessage: error instanceof Error ? error.message : 'Unknown error',
//       errorStack: error instanceof Error ? error.stack : undefined,
//       timestamp: new Date().toISOString(),
//     });

//     // Log Prisma-specific error details
//     if (error && typeof error === 'object' && 'code' in error) {
//       console.error('🔍 [Error Details] Database error code:', (error as any).code);
//       console.error('🔍 [Error Details] Database error meta:', (error as any).meta);
//     }

//     // Handle specific error cases
//     if (error instanceof Error) {
//       if (error.message.includes('User already has')) {
//         console.warn('⚠️ [createSelfEmployedProfile] User already has profile');
//         return res.status(409).json({
//           error: error.message,
//         });
//       }
//       if (error.message.includes('User not found')) {
//         console.warn('⚠️ [createSelfEmployedProfile] User not found');
//         return res.status(404).json({
//           error: error.message,
//         });
//       }
//     }

//     return res.status(500).json({
//       error: 'Failed to create self-employed profile',
//       details: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };

// // Helper function to create full name
// function createFullName(firstName?: string | null, lastName?: string | null): string {
//   const first = firstName?.trim() || '';
//   const last = lastName?.trim() || '';
//   const fullName = [first, last].filter((name) => name.length > 0).join(' ');

//   return fullName;
// }

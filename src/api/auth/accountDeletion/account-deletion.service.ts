// // services/account-deletion.service.ts
// import { db } from '../../../prisma/db';
// import bcrypt from 'bcryptjs';

// export class AccountDeletionService {
//   static async softDeleteAccount(userId: string, profileId: string, password: string) {
    
//     const user = await db.orm.public.User
//       .whereUnique({ id: userId })
//       .where({ status: 'ACTIVE' })
//       .include('UserEmail')
//       .include('business', (b) =>
//         b.include('Branches', (br) =>
//           br.include('employee', (e) =>
//             e.include('profile')
//           )
//         )
//       )
//       .first();
//     if (!user) {
//       console.log(`[AccountDeletion] ❌ User not found: ${userId}`);
//       throw new Error('User not found');
//     }
//     console.log(
//       `[AccountDeletion] ✅ User found: ${user.id}, email count: ${user.UserEmail.length}, business count: ${user.business.length}`,
//     );

//     console.log(`[AccountDeletion] Verifying password for user: ${userId}`);
//     const isValid = await bcrypt.compare(password, user.password);
//     if (!isValid) {
//       console.log(`[AccountDeletion] ❌ Invalid password for user: ${userId}`);
//       throw new Error('Invalid password');
//     }
//     console.log(`[AccountDeletion] ✅ Password verified successfully`);

//     // Increase transaction timeout to 30 seconds
//     console.log(`[AccountDeletion] Starting transaction with timeout: 30000ms`);
//     return await db.transaction(
//       async (tx) => {
//         console.log(`[AccountDeletion] ========== TRANSACTION STARTED ==========`);

//         // 1. Deactivate business first (using tx, not prisma)
//         console.log(`[AccountDeletion] Step 1: Deactivating business for userId: ${userId}`);
// const deactivateBusiness = await tx.orm.public.Business
//   .where({ userId })
//   .select('id')
//   .updateAll({ isActive: false });

//         console.log(
//           `[AccountDeletion] ✅ Business deactivated:`,
//           JSON.stringify(deactivateBusiness, null, 2),
//         );

//         if (deactivateBusiness.length === 0) {
//           console.log(`[AccountDeletion] ⚠️ No business found to deactivate for userId: ${userId}`);
//         } else {
        
//          const closedBranches = await tx.orm.public.Branch
//   .where({ businessId: deactivateBusiness[0].id })
//   .updateAll({
//     status: 'CLOSED',
//   });

//           console.log(
//             `[AccountDeletion] ✅ Branches closed: ${closedBranches.count} branches affected`,
//           );
//         }

//         // 2. Get employee IDs and profile IDs before any updates
//         console.log(`[AccountDeletion] Step 2: Collecting employee and profile IDs`);
//         const employeeIds: string[] = [];
//         const employeeProfileIds: string[] = [];

//         if (user.business[0]?.Branches) {
//           console.log(`[AccountDeletion] Processing ${user.business[0].Branches.length} branches`);
//           for (const branch of user.business[0].Branches) {
//             console.log(
//               `[AccountDeletion]   Processing branch: ${
//                 branch.id
//               }, employees: ${branch.employee?.length || 0}`,
//             );
//             if (branch.employee) {
//               for (const branchEmployee of branch.employee) {
//                 if (branchEmployee?.id) {
//                   employeeIds.push(branchEmployee.id);
//                   console.log(`[AccountDeletion]     - Employee ID: ${branchEmployee.id}`);
//                   if (branchEmployee.profile?.id) {
//                     employeeProfileIds.push(branchEmployee.profile.id);
//                     console.log(`[AccountDeletion]       Profile ID: ${branchEmployee.profile.id}`);
//                   }
//                 }
//               }
//             }
//           }
//         } else {
//           console.log(`[AccountDeletion] ⚠️ No business branches found for user`);
//         }

//         console.log(
//           `[AccountDeletion] ✅ Collected: ${employeeIds.length} employees, ${employeeProfileIds.length} employee profiles`,
//         );

//         // Deactivate all employees
//         if (employeeIds.length > 0) {
//           console.log(`[AccountDeletion] Step 2a: Deactivating ${employeeIds.length} employees`);
//           const deactivatedEmployees = await tx.employee.updateMany({
//             where: { id: { in: employeeIds } },
//             data: { isActive: false },
//           });
//           console.log(
//             `[AccountDeletion] ✅ Employees deactivated: ${deactivatedEmployees.count} records updated`,
//           );

//           // Update employee profiles (deactivate them)
//           if (employeeProfileIds.length > 0) {
//             console.log(
//               `[AccountDeletion] Step 2b: Deactivating ${employeeProfileIds.length} employee profiles`,
//             );
//             const deactivatedProfiles = await tx.profile.updateMany({
//               where: { id: { in: employeeProfileIds } },
//               data: {
//                 isActive: false,
//                 emergencyContactName: null,
//                 emergencyContactPhone: null,
//                 emergencyContactRelation: null,
//                 description: null,
//                 profileStatus: 'INACTIVE',
//               },
//             });
//             console.log(
//               `[AccountDeletion] ✅ Employee profiles deactivated: ${deactivatedProfiles.count} records updated`,
//             );

//             console.log(
//               `[AccountDeletion] Step 2c: Updating employment status for ${employeeIds.length} employees`,
//             );
//             console.log(
//               `[AccountDeletion]   Query: where id IN [${employeeIds.join(
//                 ', ',
//               )}] AND isActive = true`,
//             );
//             const updatedEmploymentStatus = await tx.employeeEmploymentStatus.updateMany({
//               where: { employeeId: { in: employeeIds }, isActive: true },
//               data: {
//                 employmentStatusId: 11,
//                 isActive: false,
//                 reason: 'Main Business account deleted',
//                 updatedAt: new Date(),
//               },
//             });
//             console.log(
//               `[AccountDeletion] ✅ Employment status updated: ${updatedEmploymentStatus.count} records affected`,
//             );
//             console.log(`[AccountDeletion]   - employmentStatusId set to: 11`);
//             console.log(`[AccountDeletion]   - isActive set to: false`);
//             console.log(`[AccountDeletion]   - reason set to: "Main Business account deleted"`);
//           }

//           // After updating employeeEmploymentStatus, add these new steps:

//           console.log(
//             `[AccountDeletion] Step 2c1: Deactivating employee employment types for ${employeeIds.length} employees`,
//           );
//           const deactivatedEmploymentTypes = await tx.employeeEmploymentType.updateMany({
//             where: {
//               employeeId: { in: employeeIds },
//               isActive: true,
//             },
//             data: {
//               isActive: false,
//               endBy: new Date(),
//               updatedAt: new Date(),
//             },
//           });
//           console.log(
//             `[AccountDeletion] ✅ Employee employment types deactivated: ${deactivatedEmploymentTypes.count} records affected`,
//           );
//           console.log(`[AccountDeletion]   - isActive set to: false`);
//           console.log(`[AccountDeletion]   - endBy set to: ${new Date().toISOString()}`);

//           console.log(
//             `[AccountDeletion] Step 2c5: Deactivating employee pay data for ${employeeIds.length} employees`,
//           );
//           const deactivatedPayData = await tx.employeePayData.updateMany({
//             where: {
//               employeeId: { in: employeeIds },
//             },
//             data: {
//               status: 'HISTORICAL',
//               canceledOn: new Date(),
//               updatedAt: new Date(),
//             },
//           });
//           console.log(
//             `[AccountDeletion] ✅ Employee pay data deactivated: ${deactivatedPayData.count} records affected`,
//           );
//           console.log(`[AccountDeletion]   - status set to: CANCELED`);
//           console.log(`[AccountDeletion]   - canceledOn set to: ${new Date().toISOString()}`);

//           // Handle in-progress shifts and breaks
//           console.log(`[AccountDeletion] Step 2d: Checking for in-progress shifts`);
//           const employeeShifts = await tx.actualShift.findMany({
//             where: {
//               employeeId: { in: employeeIds },
//               status: 'in_progress',
//             },
//             select: {
//               id: true,
//             },
//           });
//           console.log(`[AccountDeletion]   Found ${employeeShifts.length} in-progress shifts`);

//           const shiftIds = employeeShifts.map((shift) => shift.id);
//           console.log(
//             `[AccountDeletion]   Shift IDs: ${shiftIds.length > 0 ? shiftIds.join(', ') : 'none'}`,
//           );

//           if (shiftIds.length > 0) {
//             console.log(
//               `[AccountDeletion] Step 2e: Completing ${shiftIds.length} in-progress shifts`,
//             );
//             const inProgressShifts = await tx.actualShift.updateMany({
//               where: {
//                 id: { in: shiftIds },
//                 status: 'in_progress',
//               },
//               data: {
//                 status: 'completed',
//                 endTime: new Date(),
//                 endedByProfileId: profileId,
//               },
//             });
//             console.log(
//               `[AccountDeletion] ✅ Shifts completed: ${inProgressShifts.count} shifts updated from 'in_progress' to 'completed'`,
//             );
//             console.log(`[AccountDeletion]   - endTime set to: ${new Date().toISOString()}`);
//             console.log(`[AccountDeletion]   - endedByProfileId set to: ${profileId}`);

//             console.log(
//               `[AccountDeletion] Step 2f: Completing in-progress breaks for ${shiftIds.length} shifts`,
//             );
//             const inProgressBreaks = await tx.actualBreak.updateMany({
//               where: {
//                 actualShiftId: { in: shiftIds },
//                 progressStatus: 'in_progress',
//               },
//               data: {
//                 progressStatus: 'completed',
//                 endBreakTime: new Date(),
//                 breakNote: 'Break ended because business has been deleted by the owner',
//               },
//             });
//             console.log(
//               `[AccountDeletion] ✅ Breaks completed: ${inProgressBreaks.count} breaks updated from 'in_progress' to 'completed'`,
//             );
//             console.log(`[AccountDeletion]   - endBreakTime set to: ${new Date().toISOString()}`);
//           } else {
//             console.log(`[AccountDeletion] ⚠️ No in-progress shifts found for employees`);
//           }
//         } else {
//           console.log(`[AccountDeletion] ⚠️ No employees found to deactivate`);
//         }

//         // 3. Collect original emails before updating
//         console.log(`[AccountDeletion] Step 3: Collecting original emails`);
//         const originalEmails = user.UserEmail.map((email) => email.email);
//         console.log(
//           `[AccountDeletion] ✅ Original emails collected: ${originalEmails.length} emails`,
//         );
//         console.log(`[AccountDeletion]   Emails: ${originalEmails.join(', ')}`);

//         // 4. Update UserEmail records with unique emails (do this first to avoid constraint issues)
//         console.log(`[AccountDeletion] Step 4: Anonymizing ${user.UserEmail.length} user emails`);
//         for (let i = 0; i < user.UserEmail.length; i++) {
//           const userEmail = user.UserEmail[i];
//           const uniqueAnonymizedEmail = `deleted_${userId}_${
//             userEmail.id
//           }_${Date.now()}@anonymized.com`;
//           console.log(
//             `[AccountDeletion]   [${i + 1}/${user.UserEmail.length}] Anonymizing email ${
//               userEmail.email
//             } -> ${uniqueAnonymizedEmail}`,
//           );

//           await tx.userEmail.update({
//             where: { id: userEmail.id },
//             data: {
//               email: uniqueAnonymizedEmail,
//               deletedAt: new Date(),
//             },
//           });
//         }
//         console.log(`[AccountDeletion] ✅ User emails anonymized successfully`);

//         // 5. Update user password and status
//         console.log(`[AccountDeletion] Step 5: Updating user password and status`);
//         const hashedPassword = await bcrypt.hash(`deleted_${Date.now()}`, 10);
//         console.log(
//           `[AccountDeletion]   New password hash created: ${hashedPassword.substring(0, 20)}...`,
//         );
//         const updatedUser = await tx.user.update({
//           where: { id: userId },
//           data: {
//             password: hashedPassword,
//             status: 'INACTIVE',
//           },
//         });
//         console.log(`[AccountDeletion] ✅ User updated: status set to "INACTIVE"`);

//         // 6. Update the main user's profile (the account owner)
//         console.log(`[AccountDeletion] Step 6: Deactivating main user profile`);
//         const updatedMainProfile = await tx.profile.updateMany({
//           where: { userId },
//           data: {
//             isActive: false,
//             emergencyContactName: null,
//             emergencyContactPhone: null,
//             emergencyContactRelation: null,
//             description: null,
//           },
//         });
//         console.log(
//           `[AccountDeletion] ✅ Main profile deactivated: ${updatedMainProfile.count} profile(s) updated`,
//         );
//         console.log(`[AccountDeletion]   - isActive set to: false`);
//         console.log(`[AccountDeletion]   - Emergency contact fields cleared`);
//         console.log(`[AccountDeletion]   - Description cleared`);

//         // 7. Deactivate pay dates for employees
//         if (employeeIds.length > 0) {
//           console.log(
//             `[AccountDeletion] Step 7: Deactivating pay dates for ${employeeIds.length} employees`,
//           );
//           const deactivatedPayDates = await tx.payDate.updateMany({
//             where: {
//               employeeId: { in: employeeIds },
//               isActive: true,
//             },
//             data: {
//               isActive: false,
//               status: 'CANCELED',
//               canceledOn: new Date(),
//               updatedAt: new Date(),
//             },
//           });
//           console.log(
//             `[AccountDeletion] ✅ Pay dates deactivated: ${deactivatedPayDates.count} records updated`,
//           );
//           console.log(`[AccountDeletion]   - isActive set to: false`);
//           console.log(`[AccountDeletion]   - status set to: CANCELED`);
//           console.log(`[AccountDeletion]   - canceledOn set to: ${new Date().toISOString()}`);
//         } else {
//           console.log(
//             `[AccountDeletion] Step 7: Skipping pay dates deactivation - no employees found`,
//           );
//         }

//         // 8. Create deleted account record
//         console.log(`[AccountDeletion] Step 8: Creating deleted account record`);
//         const allOriginalEmails =
//           originalEmails.length > 0 ? originalEmails.join(', ') : 'No emails recorded';
//         console.log(`[AccountDeletion]   Original emails string: ${allOriginalEmails}`);

//         const deletedAccountRecord = await tx.deletedAccount.create({
//           data: {
//             originalUserId: userId,
//             originalEmails: allOriginalEmails,
//             deletedAt: new Date(),
//             deletionReason: 'User requested deletion',
//             status: 'PENDING',
//           },
//         });
//         console.log(
//           `[AccountDeletion] ✅ Deleted account record created with ID: ${deletedAccountRecord.id}`,
//         );
//         console.log(`[AccountDeletion]   - originalUserId: ${userId}`);
//         console.log(`[AccountDeletion]   - status: PENDING`);
//         console.log(`[AccountDeletion]   - deletionReason: User requested deletion`);

//         console.log(`[AccountDeletion] ========== TRANSACTION COMPLETED SUCCESSFULLY ==========`);
//         return { success: true };
//       },
//       {
//         timeout: 30000, // Increase timeout to 30 seconds
//         maxWait: 30000, // Maximum time to wait for transaction to start
//       },
//     );
//   }
// }

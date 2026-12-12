// import { getPrisma } from 'src/db/prisma.service';

// /**
//  * Checks if a given profile is a manager of a specific branch.
//  * @param {string} branchId - The ID of the branch.
//  * @param {string} profileId - The ID of the Profile to check.
//  * @returns {Promise<boolean>} - Returns true if the profile is a manager of the branch, otherwise false.
//  */
// export async function isBranchManager(branchId: string, profileId: string): Promise<boolean> {
//   try {
//     const prisma = await getPrisma();

//     const manager = await prisma.branchManager.findFirst({
//       where: {
//         branchId,
//         profileId,
//       },
//     });

//     return !!manager;
//   } catch (error) {
//     console.error('Error checking branch manager:', error);
//     throw error;
//   }
// }

// export async function getManagerUserIdsForEmployee(employeeId: string): Promise<string[]> {
//   try {
//     const prisma = await getPrisma();

//     const employee = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       include: {
//         branch: {
//           include: {
//             branchManagers: {
//               where: {
//                 managerStatus: 'ACTIVE',
//               },
//               include: {
//                 profile: {
//                   include: {
//                     user: {
//                       select: {
//                         id: true,
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });

//     if (!employee?.branch?.branchManagers) {
//       return [];
//     }

//     return employee.branch.branchManagers
//       .map((manager) => manager.profile.user.id)
//       .filter((id): id is string => id !== null);
//   } catch (error) {
//     console.error('Error getting manager user IDs:', error);
//     return [];
//   }
// }

// /**
//  * Retrieves the branchManager record ID for a specific branch and profile.
//  * @param {string} branchId - The ID of the branch.
//  * @param {string} profileId - The ID of the profile.
//  * @returns {Promise<string>} - The ID of the BranchManager record.
//  * @throws Will throw an error if the manager is not found.
//  */
// export async function getBranchManagerId(branchId: string, profileId: string): Promise<string> {
//   try {
//     const prisma = await getPrisma();

//     const manager = await prisma.branchManager.findFirst({
//       where: {
//         branchId,
//         profileId,
//       },
//       select: {
//         id: true,
//       },
//     });

//     if (!manager) {
//       throw new Error(`Manager not found for branch ${branchId} and profile ${profileId}`);
//     }

//     return manager.id;
//   } catch (error) {
//     console.error('Error retrieving branch manager ID:', error);
//     throw error;
//   }
// }
// // utils/manager.ts
// export async function getBranchManagers(
//   branchId: string,
// ): Promise<{ id: string; userId: string }[]> {
//   const prisma = await getPrisma();

//   return await prisma.employee
//     .findMany({
//       where: {
//         branchId,
//         profile: {
//           profileRole: { in: ['MANAGER', 'OWNER'] },
//         },
//       },
//       select: {
//         id: true,
//         profile: {
//           select: {
//             userId: true,
//           },
//         },
//       },
//     })
//     .then((employees) =>
//       employees.map((emp) => ({
//         id: emp.id,
//         userId: emp.profile.userId,
//       })),
//     );
// }
// export async function getBranchManagerName(
//   managerId: string,
//   profileId: string,
// ): Promise<{ firstName: string; lastName: string }> {
//   try {
//     const prisma = await getPrisma();

//     const managerName = await prisma.branchManager.findFirst({
//       where: {
//         profileId,
//       },
//       select: {
//         profile: {
//           select: { user: { select: { firstName: true, lastName: true } } },
//         },
//       },
//     });

//     if (!managerName) {
//       console.warn(`[getBranchManagerName] No manager found for managerId: ${managerId}`);
//       throw new Error(`Manager name not found for ID: ${managerId}`);
//     }

//     const userName = managerName.profile.user;

//     return userName;
//   } catch (error) {
//     console.error('[getBranchManagerName] Error retrieving branch manager ID:', error);
//     throw error;
//   }
// }

// export async function getManagerId(profileId: string): Promise<string> {
//   try {
//     const prisma = await getPrisma();

//     const manager = await prisma.branchManager.findFirst({
//       where: {
//         profileId,
//       },
//       select: {
//         id: true,
//       },
//     });

//     if (!manager) {
//       throw new Error(`Manager not found for  and profile ${profileId}`);
//     }

//     return manager.id;
//   } catch (error) {
//     console.error('Error retrieving manager ID:', error);
//     throw error;
//   }
// }

// // export async function getEmployeeManagersIds(
// //   employeeId: string
// // ): Promise<string[]> {
// //   try {
// //     const employeeBranch = await prisma.employee.findUnique({
// //       where: { id: employeeId },
// //       select: { branch: true },
// //     });

// //     const managers = await prisma.branch.findMany({
// //       where: {
// //         id: employeeBranch?.branch.id,
// //       },
// //       select: {
// //         branchManagers: {
// //           select: {
// //             id: true,
// //           },
// //         },
// //       },
// //     });

// //     if (!managers || managers.length === 0) {
// //       throw new Error(`Managers not found for employee ${employeeId}`);
// //     }

// //     // Extract just the profile IDs
// //     return managers.flatMap((branch) =>
// //       branch.branchManagers.map((manager) => manager.id)
// //     );
// //   } catch (error) {
// //     console.error('Error retrieving manager ID:', error);
// //     throw error;
// //   }
// // }

// export async function getEmployeeManagersUserIds(employeeId: string): Promise<string[]> {
//   try {
//     const prisma = await getPrisma();

//     const employeeBranch = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       select: { branch: true },
//     });

//     const managers = await prisma.branch.findMany({
//       where: {
//         id: employeeBranch?.branch.id,
//       },
//       select: {
//         branchManagers: {
//           select: {
//             profile: { select: { user: { select: { id: true } } } },
//           },
//         },
//       },
//     });

//     if (!managers || managers.length === 0) {
//       throw new Error(`Managers not found for employee ${employeeId}`);
//     }

//     // Extract just the profile IDs
//     return managers.flatMap((branch) =>
//       branch.branchManagers.map((manager) => manager.profile.user.id),
//     );
//   } catch (error) {
//     console.error('Error retrieving managers user IDs:', error);
//     throw error;
//   }
// }

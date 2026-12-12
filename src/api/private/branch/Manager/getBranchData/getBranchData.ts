// import { getPrisma } from 'src/db/prisma.service';

// export class BranchDataUtil {
//   static async getBranch(branchId: string) {
//     try {
//       const prisma = await getPrisma();
//       const branch = await prisma.branch.findUnique({
//         where: { id: branchId },
//         include: {
//           timezone: { select: { name: true } },
//           business: { include: { currency: true } },
//         },
//       });

//       return branch;
//     } catch (error: any) {
//       console.error('❌ Error fetching branch:', error);
//       throw new Error(`Failed to fetch branch: ${error.message}`);
//     }
//   }

//   static async getBranchManagers(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branch.findUnique({
//         where: { id: branchId },
//         select: { branchManagers: true },
//       });

//       return result?.branchManagers ?? [];
//     } catch (error: any) {
//       console.error('❌ Error fetching branch managers:', error);
//       throw new Error(`Failed to fetch branch managers: ${error.message}`);
//     }
//   }

//   static async getBranchWeekends(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branch.findUnique({
//         where: { id: branchId },
//         select: { BranchWeekend: true },
//       });

//       return result?.BranchWeekend ?? [];
//     } catch (error: any) {
//       console.error('❌ Error fetching branch weekends:', error);
//       throw new Error(`Failed to fetch branch weekends: ${error.message}`);
//     }
//   }

//   static async getBranchAdress(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branchAddress.findFirst({
//         where: { branchId: branchId, isActive: true },
//       });

//       return result ?? null;
//     } catch (error: any) {
//       console.error('❌ Error fetching branch weekends:', error);
//       throw new Error(`Failed to fetch branch weekends: ${error.message}`);
//     }
//   }

//   static async getBranchHolidays(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branch.findUnique({
//         where: { id: branchId },
//         select: { BranchHoliday: true },
//       });

//       return result?.BranchHoliday ?? [];
//     } catch (error: any) {
//       console.error('❌ Error fetching branch holidays:', error);
//       throw new Error(`Failed to fetch branch holidays: ${error.message}`);
//     }
//   }

//   static async getBranchOvertimeRules(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branch.findUnique({
//         where: { id: branchId },
//         select: { OvertimeRule: true },
//       });

//       return result?.OvertimeRule ?? [];
//     } catch (error: any) {
//       console.error('❌ Error fetching overtime rules:', error);
//       throw new Error(`Failed to fetch overtime rules: ${error.message}`);
//     }
//   }

//   static async getBranchPaySchedule(branchId: string) {
//     const prisma = await getPrisma();
//     try {
//       const result = await prisma.branch.findUnique({
//         where: { id: branchId },
//         select: { PaySchedule: true }, // ⚠️ double check this field
//       });

//       return result?.PaySchedule ?? [];
//     } catch (error: any) {
//       console.error('❌ Error fetching pay schedule:', error);
//       throw new Error(`Failed to fetch pay schedule: ${error.message}`);
//     }
//   }

//   static async getBranchMembers(branchId: string, currentProfileId?: string) {
//     const prisma = await getPrisma();
//     try {
//       const branchOwner = await prisma.branchManager.findFirst({
//         where: { profileId: currentProfileId, isOwner: true, branchId },
//       });

//       const currentManagers = await prisma.branchManager.findMany({
//         where: { branchId, managerStatus: 'ACTIVE' },
//         select: {
//           profile: {
//             select: { id: true, profileName: true, profileStatus: true },
//           },
//           isOwner: true,
//           id: true,
//           assignedAt: true,
//           managerStatus: true,
//         },
//       });

//       const employees = await prisma.employee.findMany({
//         where: { branchId, isActive: true },
//         select: {
//           id: true,

//           createdAt: true,

//           profile: {
//             select: {
//               profileName: true,
//               id: true,
//               profileStatus: true,
//             },
//           },
//         },
//         orderBy: { updatedAt: 'desc' },
//       });

//       let employeeProfilesWithRoles: any[] = [];
//       if (employees && employees.length > 0) {
//         employeeProfilesWithRoles = await Promise.all(
//           employees.map(async (employee) => {
//             const role = await prisma.profile.findFirst({
//               where: { id: employee.profile.id },
//               select: {
//                 id: true,
//                 profileName: true,
//                 profileRole: true,
//                 profileStatus: true,
//               },
//             });

//             return {
//               // ...employees,
//               profileWithRole: role,
//             };
//           }),
//         );
//       }

//       return {
//         branchOwner,
//         currentManagers,
//         employees: employeeProfilesWithRoles,
//       };
//     } catch (error: any) {
//       console.error('❌ Error fetching branch members:', error);
//       throw new Error(`Failed to fetch branch members: ${error.message}`);
//     }
//   }
// }

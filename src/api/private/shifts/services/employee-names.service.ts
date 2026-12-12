// // services/employee-names.service.ts
// import { getPrisma } from 'src/db/prisma.service';

// export class EmployeeNamesService {
//   /**
//    * Get employee names for a shift
//    */
//   static async getEmployeeNames(shiftId: string): Promise<string[]> {
//     try {
//       const prisma = await getPrisma();
//       const employeeShifts = await prisma.employeeShiftTemplate.findMany({
//         where: {
//           shiftTemplateId: shiftId,
//           isActive: true,
//         },
//         select: {
//           employee: {
//             select: {
//               profile: {
//                 select: {
//                   user: {
//                     select: {
//                       firstName: true,
//                       lastName: true,
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       });

//       const employeeNames: string[] = [];

//       for (const es of employeeShifts) {
//         const user = es.employee?.profile?.user;
//         if (user) {
//           const firstName = user.firstName || '';
//           const lastName = user.lastName || '';
//           const fullName = `${firstName} ${lastName}`.trim();
//           if (fullName) {
//             employeeNames.push(fullName);
//           }
//         }
//       }

//       return employeeNames;
//     } catch (error) {
//       console.error(`❌ Error fetching employee names:`, error);
//       return [];
//     }
//   }
// }

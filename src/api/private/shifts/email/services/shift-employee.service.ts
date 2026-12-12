// // services/shift-employee.service.ts
// import { getPrisma } from 'src/db/prisma.service';
// import { Locale } from '../../../branch/Manager/payScheduleLocalization';

// export interface EmployeeEmailInfo {
//   id: string;
//   email: string;
//   firstName: string;
//   lastName: string;
//   locale?: Locale;
// }

// export class ShiftEmployeeService {
//   /**
//    * Get all employees assigned to a shift with their emails
//    */
//   static async getEmployeesByShiftId(shiftId: string): Promise<EmployeeEmailInfo[]> {
//     const prisma = await getPrisma();
//     const employeeShifts = await prisma.employeeShiftTemplate.findMany({
//       where: {
//         shiftTemplateId: shiftId,
//         isActive: true,
//       },
//       include: {
//         employee: {
//           include: {
//             profile: {
//               include: {
//                 user: {
//                   select: {
//                     UserEmail: { where: { type: 'PRIMARY' }, select: { email: true } },
//                     firstName: true,
//                     lastName: true,
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });
//     const validLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];

//     const employees = employeeShifts
//       .map((es) => es.employee)
//       .filter((emp) => emp && emp.profile?.user?.UserEmail[0].email) // Filter out employees without email
//       .map((emp) => ({
//         id: emp.id,
//         email: emp.profile!.user!.UserEmail[0].email,
//         firstName: emp.profile!.user!.firstName || '',
//         lastName: emp.profile!.user!.lastName || '',
//         locale: (emp.profile!.locale || 'en') as Locale,
//       }));

//     return employees;
//   }

//   /**
//    * Group employees by their preferred locale for batch sending
//    */
//   static groupEmployeesByLocale(employees: EmployeeEmailInfo[]): Map<string, EmployeeEmailInfo[]> {
//     const grouped = new Map<string, EmployeeEmailInfo[]>();

//     employees.forEach((employee) => {
//       const locale = employee.locale || 'en';
//       if (!grouped.has(locale)) {
//         grouped.set(locale, []);
//       }
//       grouped.get(locale)!.push(employee);
//     });

//     return grouped;
//   }
// }

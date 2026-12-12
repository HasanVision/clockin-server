// import { getPrisma } from 'src/db/prisma.service';

// export const getEmployeeEmploymentTypeDates = async (employeeId: string) => {
//   try {
//     const prisma = await getPrisma();
//     const EmploymentTypeDates = await prisma.employeeEmploymentType.findFirst({
//       where: { employeeId },
//       select: { endBy: true, startOn: true },
//     });

//     if (!EmploymentTypeDates) {
//       console.warn(`[getEmployeeEndEmploymentType] ❌ No employee found with ID: ${employeeId}`);
//     }

//     return EmploymentTypeDates;
//   } catch (error) {
//     console.error('[getEmployeeEndEmploymentType] ❌ Error fetching endEmploymentDate:', error);
//     throw error;
//   }
// };

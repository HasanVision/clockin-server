import { db } from '../../../../prisma/db.js'; // adjust ../ depth if file is located elsewhere

export const getEmployeeEmploymentTypeDates = async (employeeId: string) => {
  try {
    // ✅ Prisma 8: PascalCase model, .where(), .select() with string args, terminal .first()
    const EmploymentTypeDates = await db.orm.public.EmployeeEmploymentType
      .where({ employeeId })
      .select('endBy', 'startOn')
      .first();

    if (!EmploymentTypeDates) {
      console.warn(`[getEmployeeEndEmploymentType] ❌ No employee found with ID: ${employeeId}`);
    }

    return EmploymentTypeDates;
  } catch (error) {
    console.error('[getEmployeeEndEmploymentType] ❌ Error fetching endEmploymentDate:', error);
    throw error;
  }
};
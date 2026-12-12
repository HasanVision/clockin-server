import { getPrisma } from 'src/db/prisma.service';

export const assignDefaultShiftToEmployee = async (employeeId: string, branchId: string) => {
  try {
    const prisma = await getPrisma();

    const shiftTemplate = await prisma.shiftTemplate.findFirst({
      where: {
        branchId,
        isActive: true,
      },
      include: {
        shiftTemplatedays: {
          where: { isActive: true },
          select: { weekdayId: true },
        },
      },
    });

    if (!shiftTemplate) {
      console.warn('⚠️ [assignDefaultShiftToEmployee] No default shift found for branch:', {
        branchId,
        employeeId,
      });
      return null;
    }

    const existing = await prisma.employeeShiftTemplate.findFirst({
      where: {
        employeeId,
        shiftTemplateId: shiftTemplate.id,
        isActive: true,
      },
    });

    if (existing) {
      return existing;
    }

    const employeeShift = await prisma.employeeShiftTemplate.create({
      data: {
        employeeId,
        shiftTemplateId: shiftTemplate.id,
        effectiveDate: new Date(),
        isActive: true,
        scheduleTypeEnum: 'REMOTE',
      },
    });

    const locations = shiftTemplate.shiftTemplatedays.map((day) => ({
      employeeShiftTemplateId: employeeShift.id,
      weekDayId: day.weekdayId,
      settingsLocationType: 'REMOTE' as const,
      isActive: true,
    }));

    const createdLocations = await prisma.employeeShiftLocationSettings.createMany({
      data: locations,
      skipDuplicates: true,
    });

    return employeeShift;
  } catch (error) {
    console.error('❌ [assignDefaultShiftToEmployee] Error occurred:', {
      employeeId,
      branchId,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    });
    throw error;
  }
};

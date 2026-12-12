import { getPrisma } from 'src/db/prisma.service';
import { CompensationCycle } from '@prisma/client';
import { WageSystemEnum } from '../../../../zod';

export const createPaySchedulesForBranch = async (branchId: string) => {
  const prisma = await getPrisma();
  const predefinedSchedules = [
    {
      name: 'Weekly (Hourly)',
      compensationCycle: CompensationCycle.WEEKLY,
      frequency: 1,
      paymentDay: 5, // Friday
      customPattern: null,
      description: 'Paid every Friday for hours worked during the previous week.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },
    {
      name: 'Biweekly (Hourly)',
      compensationCycle: CompensationCycle.BIWEEKLY,
      frequency: 2,
      paymentDay: null,
      customPattern: '5,19',
      description: 'Paid on the 5th and 19th of each month for the previous two-week period.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },

    {
      name: 'Monthly (Hourly)',
      compensationCycle: CompensationCycle.MONTHLY,
      frequency: 1,
      paymentDay: 30,
      description: 'Paid on the last day of each month for all hours worked during the month.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },
    {
      name: 'Monthly (Salary)',
      compensationCycle: CompensationCycle.CUSTOM,
      frequency: 1,
      paymentDay: 5,
      description: 'Paid on the 5th of each month for the upcoming month.',
      wageSystem: WageSystemEnum.enum.SALARY,
    },
  ];

  for (const schedule of predefinedSchedules) {
    const exists = await prisma.paySchedule.findFirst({
      where: {
        compensationCycle: schedule.compensationCycle,
        branchId,
      },
    });

    if (exists) {
      continue;
    }

    await prisma.paySchedule.create({
      data: {
        ...schedule,
        branchId,
      },
    });
  }
};

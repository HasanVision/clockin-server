
import { CompensationCycleEnum, WageSystemEnum } from '../../../../zod';
import { db } from '../../../../prisma/db'; // ⚠️ adjust ../ depth to match actual location
import { randomUUID } from 'node:crypto';

export const createPaySchedulesForBranch = async (branchId: string) => {
 
  const predefinedSchedules = [
    {
      name: 'Weekly (Hourly)',
      compensationCycle: CompensationCycleEnum.enum.WEEKLY,
      frequency: 1,
      paymentDay: 5, // Friday
      customPattern: null,
      description: 'Paid every Friday for hours worked during the previous week.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },
    {
      name: 'Biweekly (Hourly)',
      compensationCycle: CompensationCycleEnum.enum.BIWEEKLY,
      frequency: 2,
      paymentDay: null,
      customPattern: '5,19',
      description: 'Paid on the 5th and 19th of each month for the previous two-week period.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },

    {
      name: 'Monthly (Hourly)',
      compensationCycle: CompensationCycleEnum.enum.MONTHLY,
      frequency: 1,
      paymentDay: 30,
      description: 'Paid on the last day of each month for all hours worked during the month.',
      wageSystem: WageSystemEnum.enum.HOURLY,
    },
    {
      name: 'Monthly (Salary)',
      compensationCycle: CompensationCycleEnum.enum.CUSTOM,
      frequency: 1,
      paymentDay: 5,
      description: 'Paid on the 5th of each month for the upcoming month.',
      wageSystem: WageSystemEnum.enum.SALARY,
    },
  ];

  for (const schedule of predefinedSchedules) {
    const exists = await db.orm.public.PaySchedule
      .where({
        compensationCycle: schedule.compensationCycle,
        branchId,
      })
      .first();

    if (exists) {
      continue;
    }

    await db.orm.public.PaySchedule.create({
      ...schedule,
      branchId,
      id: randomUUID(),
      updatedAt: new Date(),
    });
  }
};

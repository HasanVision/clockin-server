import { generatePayDates } from '../private/employees/employmentDetails/compensation/generatePayDates';
import { getCountryCurrency } from '../private/countryUtils/countryUtil';
import { CountryCode, WageSystem } from '@prisma/client';
import { getPrisma } from 'src/db/prisma.service';

export const createDefaultEmployeePayData = async (
  employeeId: string,
  branchId: string,
  countryCode: CountryCode,
  timezone: string,
) => {
  // 1. Check if already exists (idempotent)

  const prisma = await getPrisma();
  const existing = await prisma.employeePayData.findFirst({
    where: {
      employeeId,
      status: 'CURRENT',
    },
  });

  if (existing) {
    return existing;
  }

  // 2. Get branch pay schedule
  const paySchedule = await prisma.paySchedule.findFirst({
    where: {
      branchId,
    },
  });

  if (!paySchedule) {
    console.warn('⚠️ No PaySchedule found for branch:', branchId);
    return null;
  }

  // 3. Get weekends (needed for pay calculation)
  const branchWeekends = await prisma.branchWeekend.findMany({
    where: { branchId },
    include: {
      weekDay: {
        select: { id: true, name: true },
      },
    },
  });

  const currencyData = await getCountryCurrency(countryCode);
  const currencyCode = currencyData.code;
  const payData = await prisma.employeePayData.create({
    data: {
      employeeId,
      status: 'CURRENT',
      hourlyWage: 20,
      wageSystem: WageSystem.HOURLY,
      Currency: currencyCode,
    },
  });

  // 5. Generate Pay Dates
  await generatePayDates(
    employeeId,
    paySchedule,
    payData.id,
    branchWeekends,
    payData.wageSystem,
    branchId,
  );

  return payData;
};

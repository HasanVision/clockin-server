import { randomUUID } from 'node:crypto';

import { generatePayDates } from '../private/employees/employmentDetails/compensation/generatePayDates.js';
import { getCountryCurrency } from '../private/countryUtils/countryUtil.js';
import { db } from '../../prisma/db.js';
import type { CountryCode } from '../../zod/enumMetaData/enums.js';

export const createDefaultEmployeePayData = async (
  employeeId: string,
  branchId: string,
  countryCode: CountryCode,
  timezone: string,
) => {
  const existing = await db.orm.public.EmployeePayData
    .where({ employeeId, status: 'CURRENT' })
    .first();

  if (existing) return existing;

  const paySchedule = await db.orm.public.PaySchedule
    .where({ branchId })
    .first();

  if (!paySchedule) {
    console.warn('⚠️ No PaySchedule found for branch:', branchId);
    return null;
  }

  const branchWeekends = await db.orm.public.BranchWeekend
    .where({ branchId })
    .include('weekDay', (rel) => rel.select('id', 'name'))
    .all();

  const currencyData = await getCountryCurrency(countryCode);
  if (!currencyData) {
    console.warn('⚠️ No currency config found for country:', countryCode);
    return null;
  }

  const payData = await db.orm.public.EmployeePayData.create({
    id: randomUUID(), // remove if DB has default
    employeeId,
    status: 'CURRENT',
    hourlyWage: 20,
    wageSystem: 'HOURLY',
    currency: currencyData.code, // verify field name (could be Currency)
    updatedAt: new Date(),
  });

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
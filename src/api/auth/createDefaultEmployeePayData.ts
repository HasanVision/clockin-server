// import { generatePayDates } from '../private/employees/employmentDetails/compensation/generatePayDates';
// import { getCountryCurrency } from '../private/countryUtils/countryUtil';
// import { db } from '../../prisma/db';
// import type { CountryCode, CountryCodeEnum } from '../../zod/schema/employee/employee-details/compensation.schema';
// import { WageSystemSchema } from 'src/zod/schema/employee/payroll.schemas';

// export const createDefaultEmployeePayData = async (
//   employeeId: string,
//   branchId: string,
//   countryCode: CountryCode,
//   timezone: string,
// ) => {
//   // 1. findFirst → .where({...}).first()
//   const existing = await db.orm.public.EmployeePayData
//     .where({ employeeId, status: 'CURRENT' })
//     .first();

//   if (existing) {
//     return existing;
//   }

//   // 2. findFirst → .where({...}).first()
//   const paySchedule = await db.orm.public.PaySchedule
//     .where({ branchId })
//     .first();

//   if (!paySchedule) {
//     console.warn('⚠️ No PaySchedule found for branch:', branchId);
//     return null;
//   }

//   // 3. findMany with nested include + select → .where({...}).include('rel', cb).all()
//   const branchWeekends = await db.orm.public.BranchWeekend
//     .where({ branchId })
//     .include('weekDay', (rel) => rel.select('id', 'name'))
//     .all();

//   const currencyData = await getCountryCurrency(countryCode);
//   const CountryCodeEnum = currencyData.code;

//   // 4. create — fields directly, plus updatedAt (see note below)
//   const payData = await db.orm.public.EmployeePayData.create({
//     employeeId,
//     status: 'CURRENT',
//     hourlyWage: 20,
//     wageSystem: WageSystemSchema.HOURLY,
//     CurrencyC,
//     updatedAt: new Date(),   // required if no @default(now()) in schema
//   });

//   // 5. Generate Pay Dates
//   await generatePayDates(
//     employeeId,
//     paySchedule,
//     payData.id,
//     branchWeekends,
//     payData.wageSystem,
//     branchId,
//   );

//   return payData;
// };
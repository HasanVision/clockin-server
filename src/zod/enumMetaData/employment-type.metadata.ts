// import { EmploymentType } from '../schema/employee/employee.schema';

// export const EMPLOYMENT_TYPE_METADATA: Record<
//   EmploymentType,
//   { label: string; description?: string }
// > = {
//   FULLTIME: {
//     label: 'Full-time',
//     description: 'Works full hours (e.g. 35–40 hours/week)',
//   },
//   PARTTIME: {
//     label: 'Part-time',
//     description: 'Works reduced hours, usually permanent',
//   },
//   APPRENTICE: {
//     label: 'Apprentice',
//     description: 'Formal on-the-job training program',
//   },
//   INTERNSHIP: {
//     label: 'Internship',
//     description: 'Temporary position for learning or experience',
//   },
//   TEMPORARY: {
//     label: 'Temporary',
//     description: 'Short-term role',
//   },
//   CASUAL: {
//     label: 'Casual',
//     description: 'Works on demand with no guaranteed hours',
//   },
//   SEASONAL: {
//     label: 'Seasonal',
//     description: 'Works during specific seasons or events',
//   },
//   VOLUNTEER: {
//     label: 'Volunteer',
//     description: 'Unpaid work, often for non-profits',
//   },
//   ON_CALL: {
//     label: 'On-call',
//     description: 'Available as needed, often short notice',
//   },
// };

// type TemporaryEmploymentType =
//   | 'INTERNSHIP'
//   | 'TEMPORARY'
//   | 'SEASONAL'
//   | 'APPRENTICE';

// export function isTemporaryEmployment(
//   type: EmploymentType
// ): type is TemporaryEmploymentType {
//   return ['INTERNSHIP', 'TEMPORARY', 'SEASONAL', 'APPRENTICE'].includes(type);
// }

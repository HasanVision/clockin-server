// // utils/timezone-helper.ts

// import { getPrisma } from 'src/db/prisma.service';

// export async function getEmployeeTimezone(employeeId: string): Promise<string> {
//   const prisma = await getPrisma();
//   // First try to get employee's profile timezone (their preference)
//   const employee = await prisma.employee.findUnique({
//     where: { id: employeeId },
//     select: {
//       profile: {
//         select: {
//           timezone: {
//             select: { name: true },
//           },
//         },
//       },
//       branch: {
//         select: {
//           timezone: {
//             select: { name: true },
//           },
//         },
//       },
//     },
//   });

//   // Priority: Employee's profile timezone > Branch timezone > Default
//   // Employee's profile timezone is their personal preference (e.g., remote worker)
//   // Branch timezone is where the actual work location is
//   const timezone = employee?.profile?.timezone?.name || 'UTC';

//   return timezone;
// }

// export async function getEmployeeAndBranchTimezones(
//   employeeId: string,
//   branchId: string,
// ): Promise<{
//   employeeTimezone: string;
//   branchTimezone: string;
// }> {
//   const prisma = await getPrisma();
//   const employee = await prisma.employee.findUnique({
//     where: { id: employeeId },
//     select: {
//       profile: {
//         // ✅ lowercase 'profile'
//         select: {
//           timezone: {
//             // ✅ lowercase 'timezone'
//             select: { name: true },
//           },
//         },
//       },
//       branch: {
//         // ✅ lowercase 'branch'
//         select: {
//           timezone: {
//             // ✅ lowercase 'timezone'
//             select: { name: true },
//           },
//         },
//       },
//     },
//   });

//   return {
//     employeeTimezone: employee?.profile?.timezone?.name || 'UTC',
//     branchTimezone: employee?.branch?.timezone?.name || 'UTC',
//   };
// }
// // For email footers, you might want to show both:
// export function formatEmailTimezoneFooter(
//   employeeTimezone: string,
//   branchTimezone: string,
// ): string {
//   if (employeeTimezone === branchTimezone) {
//     return `All times shown in ${employeeTimezone} (your local timezone)`;
//   }
//   return `All times shown in ${employeeTimezone} (your preferred timezone). Branch location: ${branchTimezone}`;
// }

// export function formatDateTimeInTimezone(
//   date: Date,
//   timezone: string,
//   includeTimeZoneName = true,
// ): string {
//   const options: Intl.DateTimeFormatOptions = {
//     weekday: 'long',
//     year: 'numeric',
//     month: 'long',
//     day: 'numeric',
//     hour: 'numeric',
//     minute: 'numeric',
//     hour12: true,
//     timeZone: timezone,
//   };

//   if (includeTimeZoneName) {
//     options.timeZoneName = 'short';
//   }

//   return new Intl.DateTimeFormat('en-US', options).format(date);
// }

// export function formatTimeInTimezone(date: Date, timezone: string): string {
//   return new Intl.DateTimeFormat('en-US', {
//     hour: 'numeric',
//     minute: 'numeric',
//     hour12: true,
//     timeZone: timezone,
//   }).format(date);
// }

// export function formatDateInTimezone(date: Date, timezone: string): string {
//   return new Intl.DateTimeFormat('en-US', {
//     weekday: 'long',
//     year: 'numeric',
//     month: 'long',
//     day: 'numeric',
//     timeZone: timezone,
//   }).format(date);
// }

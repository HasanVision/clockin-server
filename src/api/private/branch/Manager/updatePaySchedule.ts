// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { isBranchManager } from '../../utils/manager';
// import { getSafeLocale, localizePaySchedule } from './payScheduleLocalization';
// import { ChangeType, CompensationCycle, WageSystem } from '@prisma/client';
// import { PaySchedule } from '../../../../zod';
// import { safeParam } from '../../../express-helpers';

// async function getNextPayScheduleVersion(payScheduleId: string): Promise<number> {
//   const prisma = await getPrisma();
//   const lastHistory = await prisma.payScheduleHistory.findFirst({
//     where: { payScheduleId },
//     orderBy: { version: 'desc' },
//     select: { version: true },
//   });

//   const nextVersion = (lastHistory?.version || 0) + 1;

//   return nextVersion;
// }

// async function createPayScheduleHistoryEntry(
//   payScheduleId: string,
//   version: number,
//   currentData: any,
//   changedByProfileId: string,
//   changeType: ChangeType,
//   changesJson?: Record<string, any>,
// ) {
//   const prisma = await getPrisma();
//   const historyEntry = await prisma.payScheduleHistory.create({
//     data: {
//       payScheduleId,
//       version,
//       name: currentData.name,
//       description: currentData.description,
//       wageSystem: currentData.wageSystem,
//       compensationCycle: currentData.compensationCycle,
//       frequency: currentData.frequency,
//       paymentDay: currentData.paymentDay,
//       customPattern: currentData.customPattern,
//       branchId: currentData.branchId,
//       changedByProfileId,
//       changeType,
//       changesJson,
//     },
//   });

//   return historyEntry;
// }

// export const updatePaySchedule: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const startTime = Date.now();

//   const scheduleId = safeParam(req.params['scheduleId']);

//   const formData = req.body;
//   const profileId = req.profileId;
//   const locale = getSafeLocale(req.locale);

//   if (!scheduleId) {
//     console.warn('⚠️ [updatePaySchedule] Missing scheduleId');

//     res.status(400).json({ message: 'scheduleId is required' });
//     return;
//   }

//   if (!formData || typeof formData !== 'object') {
//     console.warn('⚠️ [updatePaySchedule] Invalid form data', {
//       formData,
//       type: typeof formData,
//     });

//     res.status(400).json({ error: 'Invalid update data' });
//     return;
//   }

//   try {
//     const prisma = await getPrisma();
//     const employee = await prisma.employee.findFirst({
//       where: { profileId },
//       select: {
//         id: true,
//         profile: {
//           select: {
//             profileName: true,
//           },
//         },
//       },
//     });

//     if (!employee) {
//       console.warn('⛔ [updatePaySchedule] Employee not found for profile', {
//         profileId,
//       });

//       res.status(403).json({
//         message: 'Access denied. You must be an employee to update pay schedule.',
//       });
//       return;
//     }
//     const existingPaySchedule = await prisma.paySchedule.findUnique({
//       where: { id: scheduleId },
//     });

//     if (!existingPaySchedule) {
//       console.warn('⚠️ [updatePaySchedule] Pay schedule not found', {
//         scheduleId,
//       });

//       res.status(404).json({ message: 'Pay schedule not found' });
//       return;
//     }

//     const isManager = await isBranchManager(existingPaySchedule.branchId, profileId);

//     if (!isManager) {
//       console.warn('⛔ [updatePaySchedule] Unauthorized manager access', {
//         profileId,
//         branchId: existingPaySchedule.branchId,
//       });

//       res.status(403).json({
//         message: 'Access denied. You are not authorized to update this branch.',
//       });
//       return;
//     }

//     const changes: Record<string, { from: any; to: any }> = {};

//     if (
//       typeof formData.paymentDay === 'number' &&
//       formData.paymentDay !== existingPaySchedule.paymentDay
//     ) {
//       changes['paymentDay'] = {
//         from: existingPaySchedule.paymentDay,
//         to: formData.paymentDay,
//       };
//     }

//     if (
//       typeof formData.customPattern === 'string' &&
//       formData.customPattern !== existingPaySchedule.customPattern
//     ) {
//       changes['customPattern'] = {
//         from: existingPaySchedule.customPattern,
//         to: formData.customPattern,
//       };
//     }

//     if (
//       typeof formData.description === 'string' &&
//       formData.description !== existingPaySchedule.description
//     ) {
//       changes['description'] = {
//         from: existingPaySchedule.description,
//         to: formData.description,
//       };
//     }

//     if (typeof formData.name === 'string' && formData.name !== existingPaySchedule.name) {
//       changes['name'] = {
//         from: existingPaySchedule.name,
//         to: formData.name,
//       };
//     }

//     if (
//       typeof formData.frequency === 'number' &&
//       formData.frequency !== existingPaySchedule.frequency
//     ) {
//       changes['frequency'] = {
//         from: existingPaySchedule.frequency,
//         to: formData.frequency,
//       };
//     }

//     if (formData.wageSystem && formData.wageSystem !== existingPaySchedule.wageSystem) {
//       changes['wageSystem'] = {
//         from: existingPaySchedule.wageSystem,
//         to: formData.wageSystem,
//       };
//     }

//     if (
//       formData.compensationCycle &&
//       formData.compensationCycle !== existingPaySchedule.compensationCycle
//     ) {
//       changes['compensationCycle'] = {
//         from: existingPaySchedule.compensationCycle,
//         to: formData.compensationCycle,
//       };
//     }

//     if (Object.keys(changes).length === 0) {
//       const allPaySchedulesFromDb = await prisma.paySchedule.findMany({
//         where: { branchId: existingPaySchedule.branchId },
//         orderBy: { createdAt: 'asc' },
//       });

//       const localizedSchedules: PaySchedule[] = allPaySchedulesFromDb.map((schedule) => {
//         const localized = localizePaySchedule(schedule, locale);

//         return {
//           id: schedule.id,
//           name: localized.name,
//           description: schedule.description,
//           wageSystem: schedule.wageSystem as 'HOURLY' | 'SALARY',
//           compensationCycle: schedule.compensationCycle as
//             | 'WEEKLY'
//             | 'BIWEEKLY'
//             | 'MONTHLY'
//             | 'CUSTOM',
//           frequency: schedule.frequency,
//           paymentDay: schedule.paymentDay,
//           customPattern: schedule.customPattern,
//           branchId: schedule.branchId,
//           createdAt: schedule.createdAt,
//           updatedAt: schedule.updatedAt,
//         };
//       });

//       res.status(200).json(localizedSchedules);
//       return;
//     }

//     const updateData: Partial<{
//       paymentDay: number;
//       description: string;
//       customPattern: string;
//       name: string;
//       wageSystem: WageSystem;
//       compensationCycle: CompensationCycle;
//       frequency: number;
//       updatedAt: Date;
//     }> = {
//       updatedAt: new Date(),
//     };

//     if (typeof formData.paymentDay === 'number') {
//       updateData.paymentDay = formData.paymentDay;
//     }

//     if (typeof formData.customPattern === 'string') {
//       updateData.customPattern = formData.customPattern;
//     }

//     if (typeof formData.description === 'string') {
//       updateData.description = formData.description;
//     }

//     if (typeof formData.name === 'string') {
//       updateData.name = formData.name;
//     }

//     if (typeof formData.frequency === 'number') {
//       updateData.frequency = formData.frequency;
//     }

//     if (formData.wageSystem) {
//       updateData.wageSystem = formData.wageSystem;
//     }

//     if (formData.compensationCycle) {
//       updateData.compensationCycle = formData.compensationCycle;
//     }

//     const updatedPaySchedule = await prisma.paySchedule.update({
//       where: { id: scheduleId },
//       data: updateData,
//     });

//     const nextVersion = await getNextPayScheduleVersion(scheduleId);

//     await createPayScheduleHistoryEntry(
//       scheduleId,
//       nextVersion,
//       updatedPaySchedule,
//       profileId,
//       'UPDATE',
//       changes,
//     );

//     const allPaySchedulesFromDb = await prisma.paySchedule.findMany({
//       where: { branchId: existingPaySchedule.branchId },
//       orderBy: { createdAt: 'asc' },
//     });

//     const localizedSchedules: PaySchedule[] = allPaySchedulesFromDb.map((schedule) => {
//       const localized = localizePaySchedule(schedule, locale);

//       return {
//         id: schedule.id,
//         name: localized.name,
//         description: schedule.description,
//         wageSystem: schedule.wageSystem as 'HOURLY' | 'SALARY',
//         compensationCycle: schedule.compensationCycle as
//           | 'WEEKLY'
//           | 'BIWEEKLY'
//           | 'MONTHLY'
//           | 'CUSTOM',
//         frequency: schedule.frequency,
//         paymentDay: schedule.paymentDay,
//         customPattern: schedule.customPattern,
//         branchId: schedule.branchId,
//         createdAt: schedule.createdAt,
//         updatedAt: schedule.updatedAt,
//       };
//     });

//     res.status(200).json(localizedSchedules);
//   } catch (error) {
//     const duration = Date.now() - startTime;

//     console.error('💥 [updatePaySchedule] Fatal error', {
//       durationMs: duration,
//       errorMessage: (error as Error).message,
//       errorStack: (error as Error).stack,
//       scheduleId,
//       profileId,
//       formData,
//     });

//     res.status(500).json({
//       message: 'Failed to update pay schedule',
//       error: (error as Error).message,
//     });
//   }
// };

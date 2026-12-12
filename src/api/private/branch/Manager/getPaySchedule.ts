// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { isBranchManager } from '../../utils/manager';

// import { getSafeLocale, localizePaySchedule } from './payScheduleLocalization';
// import { BranchPayScheduleSchema } from '../../../../zod';
// import { safeParam } from '../../../express-helpers';

// const BranchPayScheduleArraySchema = BranchPayScheduleSchema.array();

// export const getPaySchedule: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const branchId = safeParam(req.params['branchId']);
//   const prisma = await getPrisma();
//   const profileId = req.profileId;
//   const locale = getSafeLocale(req.locale);
//   if (!branchId) {
//     res.status(400).json({ message: 'Branch ID is required' });
//     return;
//   }

//   try {
//     const isManager = await isBranchManager(branchId, profileId);
//     if (!isManager) {
//       res.status(403).json({
//         message: 'Access denied. You are not authorized to view this branch.',
//       });
//       return;
//     }

//     const payScheduleFromDb = await prisma.paySchedule.findMany({
//       where: { branchId },
//     });

//     if (payScheduleFromDb.length === 0) {
//       res.status(404).json({ message: 'No pay schedules found' });
//       return;
//     }
//     const normalized = payScheduleFromDb.map((ps) => ({
//       ...ps,
//       createdAt: ps.createdAt.toISOString(),
//       updatedAt: ps.updatedAt.toISOString(),
//     }));

//     // Localize the schedules
//     const localized = normalized.map((schedule) => localizePaySchedule(schedule, locale));

//     const parsed = BranchPayScheduleArraySchema.safeParse(localized);

//     if (!parsed.success) {
//       res.status(500).json({
//         message: 'Internal data shape error for paySchedule',
//         issues: parsed.error.issues,
//       });
//       return;
//     }

//     res.status(200).json(parsed.data);
//   } catch (error) {
//     console.error('Error fetching paySchedule:', {
//       errorMessage: (error as Error).message,
//       errorStack: (error as Error).stack,
//     });
//     res.status(500).json({ message: 'Failed to fetch branch.', error });
//   }
// };

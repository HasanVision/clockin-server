// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { isBranchManager } from '../../utils/manager';

// import z from 'zod';
// import {
//   OvertimeRuleResponse,
//   OvertimeRuleSchema,
//   UpdateOvertimeRuleSchema,
// } from '../../../../zod';
// import { safeParam } from '../../../express-helpers';

// export const getBranchOverTime: RequestHandler = async (
//   req: Request,
//   res: Response<OvertimeRuleResponse | { message: string; error?: any }>,
// ): Promise<void> => {
//   const branchId = safeParam(req.params['branchId']);
//   const profileId = req.profileId;

//   if (!branchId) {
//     console.warn('⚠️ Missing branchId in request.');
//     res.status(400).json({ message: 'Branch ID is required' });
//     return;
//   }

//   try {
//     const isManager = await isBranchManager(branchId, profileId);
//     const prisma = await getPrisma();
//     if (!isManager) {
//       console.warn(`⛔ Access denied. Profile ${profileId} is not a manager of branch ${branchId}`);
//       res.status(403).json({
//         message: 'Access denied. You are not authorized to view this branch.',
//       });
//       return;
//     }

//     const overTime = await prisma.overtimeRule.findFirst({
//       where: { branchId, isActive: true },
//     });

//     if (!overTime) {
//       console.warn(`❌ Overtime rules not found for branch (ID: ${branchId})`);
//       res.status(404).json({ message: 'Overtime rules not found' });
//       return;
//     }

//     const response: OvertimeRuleResponse = {
//       success: true,
//       data: overTime,
//       message: 'Successfully retrieved overtime rules',
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error fetching branch overtime rules:', error);
//     res.status(500).json({
//       message: 'Failed to fetch overtime rules.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

// export const updateOvertimeRule: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const branchId = safeParam(req.params['branchId']);
//     const ruleId = safeParam(req.params['ruleId']);

//     const profileId = req.profileId;
//     const input = req.body;

//     if (!branchId) {
//       res.status(401).json({
//         success: false,
//         message: 'branchId not authenticated',
//       });
//       return;
//     }
//     const isManager = await isBranchManager(branchId, profileId);

//     if (!isManager) {
//       console.warn('🚫 Unauthorized attempt to update overtime rule', {
//         profileId,
//         branchId,
//         ruleId,
//       });
//       res.status(403).json({
//         message: 'Access denied. You are not authorized to manage this branch.',
//       });
//       return;
//     }

//     const validatedData = UpdateOvertimeRuleSchema.parse(input.data);

//     await prisma.overtimeRule.update({
//       where: { id: ruleId, branchId, isActive: true },
//       data: {
//         isActive: false,
//         updatedAt: new Date(),
//       },
//     });

//     const cleanData = {
//       branchId,
//       isActive: true,
//       weeklyThresholdHours: validatedData.weeklyThresholdHours,
//       dailyThresholdHours: validatedData.dailyThresholdHours,
//       doubleTimeDailyHours: validatedData.doubleTimeDailyHours,
//       overtimeMultiplier: validatedData.overtimeMultiplier,
//       holidayMultiplier: validatedData.holidayMultiplier,
//       doubleTimeMultiplier: validatedData.doubleTimeMultiplier,
//     };

//     const newRule = await prisma.overtimeRule.create({ data: cleanData });

//     const validatedRule = OvertimeRuleSchema.parse(newRule);

//     const response: OvertimeRuleResponse = {
//       success: true,
//       data: validatedRule, // ✅ Return the new rule
//       message: 'Overtime rule updated successfully',
//     };
//     res.status(200).json(response);
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       console.error('❌ Zod validation error:', error);
//       res.status(400).json({
//         message: 'Invalid input data',
//         error: error,
//       });
//       return;
//     }

//     console.error('❌ Error updating overtime rule:', {
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : null,
//     });

//     res.status(500).json({
//       message: 'Failed to update overtime rule',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

// import { RequestHandler, Request, Response } from 'express';

// import { BranchDataUtil } from './getBranchData';
// import { BranchHolidayUtil } from '../holiday/holiday';
// import { getParam } from '../../../../express-helpers';

// export class BranchController {
//   public static getBranchData: RequestHandler = async (
//     req: Request,
//     res: Response,
//   ): Promise<void> => {
//     try {
//       const branchId = getParam(req, 'branchId');

//       const locale = req.locale;
//       if (!branchId) {
//         res.status(400).json({
//           message: 'Branch ID is required',
//         });
//         return;
//       }

//       const [
//         branchBasic,
//         branchAddress,
//         branchManagers,
//         branchWeekends,

//         branchOvertimeRules,
//         branchPaySchedule,
//         branchManagersAndEmployees,
//         branchHoliday,
//       ] = await Promise.all([
//         BranchDataUtil.getBranch(branchId),
//         BranchDataUtil.getBranchAdress(branchId),
//         BranchDataUtil.getBranchManagers(branchId),
//         BranchDataUtil.getBranchWeekends(branchId),

//         BranchDataUtil.getBranchOvertimeRules(branchId),
//         BranchDataUtil.getBranchPaySchedule(branchId),
//         BranchDataUtil.getBranchMembers(branchId),
//         BranchHolidayUtil.getBranchHolidays(branchId),
//       ]);

//       const result = {
//         branchBasic,
//         branchAddress,
//         branchManagers,
//         branchWeekends,

//         branchOvertimeRules,
//         branchPaySchedule,
//         branchManagersAndEmployees,
//         branchHoliday,
//       };

//       res.status(200).json(result);
//     } catch (error) {
//       console.error('💥 [BranchController.getBranchData] Error:', error);
//       BranchController.handleError(res, error, 'fetching branch data');
//     }
//   };

//   private static handleError(res: Response, error: any, context: string): void {
//     console.error(`❌ Error ${context}:`, error);

//     if (error.message?.includes('not found') || error.message?.includes('No data')) {
//       res.status(404).json({
//         message: 'Branch data not found',
//         error: error.message,
//       });
//     } else {
//       res.status(500).json({
//         message: `Failed to ${context}!`,
//         error: error.message,
//       });
//     }
//   }
// }

// export const getBranchDataController = BranchController.getBranchData;

// export default BranchController;

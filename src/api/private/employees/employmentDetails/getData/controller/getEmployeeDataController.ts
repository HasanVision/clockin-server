// import { RequestHandler, Request, Response } from 'express';

// import { EmployeeDataUtil } from '../getEmployeeData';
// import { Locale } from '../../../../components/notifications/getProcessor/shift-attendance.generator';
// import { safeParam } from '../../../../../express-helpers';
// export class EmployeeController {
//   public static getEmployeeData: RequestHandler = async (
//     req: Request,
//     res: Response,
//   ): Promise<void> => {
//     try {
//       const employeeId = safeParam(req.params['employeeId']);
//       const isLatest = true;
//       const isActive = true;

//       if (!employeeId) {
//         res.status(400).json({
//           success: false,
//           message: 'BusemployeeIdiness ID is required',
//         });
//         return;
//       }

//       const locale = req.locale as Locale;
//       const [
//         profile,
//         employee,
//         branch,
//         status,
//         employmentType,
//         employeeShiftTemplate,
//         payDates,
//         payData,
//         payDatesValidation,
//         employeeShiftAttendence,
//         shiftEdits,
//       ] = await Promise.all([
//         EmployeeDataUtil.employeeProfile(employeeId),
//         EmployeeDataUtil.employeeBasic(employeeId),
//         EmployeeDataUtil.employeeBranch(employeeId),
//         EmployeeDataUtil.employedEmploymentStatus(employeeId, isLatest),
//         EmployeeDataUtil.employeeEmploymentType(employeeId, isActive),
//         EmployeeDataUtil.employeeShiftTemplate(employeeId, isActive),
//         EmployeeDataUtil.employedPayDates(employeeId, isActive),
//         EmployeeDataUtil.employeePayData(employeeId, locale),
//         EmployeeDataUtil.validateEmployeePayPeriodsUtil(employeeId, locale),
//         EmployeeDataUtil.employeeShiftAttendence(employeeId),
//         EmployeeDataUtil.employeeShiftEdits(employeeId),
//       ]);

//       const result = {
//         profile,
//         employee,
//         branch,
//         status,
//         employmentType,
//         employeeShiftTemplate,
//         payDates,
//         payData,
//         payDatesValidation,
//         employeeShiftAttendence,
//         shiftEdits,
//       };

//       res.status(200).json(result);
//     } catch (error) {
//       console.error('💥 [EmployeeController.getEmployeeData] Error:', error);
//       EmployeeController.handleError(res, error, 'fetching employment data');
//     }
//   };
//   /**
//    * Unified error handling method
//    */
//   private static handleError(res: Response, error: any, context: string): void {
//     console.error(`❌ Error ${context}:`, error);

//     if (error.message?.includes('not found') || error.message?.includes('No data')) {
//       res.status(404).json({
//         message: `Employment data not found`,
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

// // Export for use in routes
// export const getEmploymentDataController = EmployeeController.getEmployeeData;

// export default EmployeeController;

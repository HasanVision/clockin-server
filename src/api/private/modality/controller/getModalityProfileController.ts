// import { RequestHandler, Request, Response } from 'express';
// import { ModalityUtil } from '../getModalityProfile';
// import { Locale } from '../../components/notifications/getProcessor/shift-attendance.generator';

// export class ModalityController {
//   /**
//    * Controller that always returns both profile and branch data
//    */
//   public static getModalityData: RequestHandler = async (
//     req: Request,
//     res: Response
//   ): Promise<void> => {
//     try {
//       const profileId = req.profileId;
//       const userId = req.userId;
//       // const isLatest = true;
//       // const isActive = true;
//       const locale = (req.locale as Locale) || 'en'; // Get from request

//       // Fetch both profile and branch data in parallel
//       const [
//         employee,
//         shiftNotificationSettings,
//         branch,
//         status,
//         employmentType,
//         shiftTemplate,
//         payDates,
//         payData,
//         payDatesValidation,
//       ] = await Promise.all([
//         ModalityUtil.getEmployedProfile(profileId),
//         ModalityUtil.getModalityShiftNotiSettings(profileId),
//         ModalityUtil.getEmployedBranch(profileId),
//         ModalityUtil.getEmployedEmploymentStatus(profileId,),
//         ModalityUtil.getEmployedEmploymentType(profileId,),
//         ModalityUtil.getEmployedShiftTemplate(profileId,),
//         ModalityUtil.getEmployedPayDates(profileId,),
//         ModalityUtil.getEmployedPayData(profileId),
//         ModalityUtil.validatePayPeriodsUtil(profileId, locale),
//       ]);

//       const result = {
//         employee,
//         shiftNotificationSettings,
//         branch,
//         status,
//         employmentType,
//         shiftTemplate,
//         payDates,
//         payData,

//         payDatesValidation,
//       };

  
//       res.status(200).json(result);
//     } catch (error) {
//       ModalityController.handleError(res, error, 'fetching employment data');
//     }
//   };

//   /**
//    * Unified error handling method
//    */
//   private static handleError(res: Response, error: any, context: string): void {
//     console.error(`❌ Error ${context}:`, error);

//     if (
//       error.message?.includes('not found') ||
//       error.message?.includes('No data')
//     ) {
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
// export const getEmploymentDataController = ModalityController.getModalityData;

// export default ModalityController;

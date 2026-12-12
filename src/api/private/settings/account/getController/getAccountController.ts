// import { RequestHandler, Request, Response } from 'express';
// import { AccountsUtil } from './accountUtil';
// import { safeParam } from '../../../../express-helpers';

// export class GetAccountController {
//   public static getSettingsData: RequestHandler = async (
//     req: Request,
//     res: Response,
//   ): Promise<void> => {
//     try {
//       const userId = req.userId;

//       // const businessId = req.params['businessId'];
//       const businessId = safeParam(req.params['businessId']);

//       // ✅ Validate businessId exists
//       if (!businessId) {
//         res.status(400).json({
//           success: false,
//           message: 'Business ID is required',
//         });
//         return;
//       }

//       const [userInfo, businessInfo] = await Promise.all([
//         AccountsUtil.userInfo(userId),
//         AccountsUtil.BusinessInfo(userId, businessId),
//       ]);

//       const result = {
//         userInfo,
//         businessInfo,
//       };

//       res.status(200).json(result);
//     } catch (error: any) {
//       GetAccountController.handleError(res, error, 'fetching employment data');
//     }
//   };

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

// export const getSettingsDataController = GetAccountController.getSettingsData;
// export default GetAccountController;

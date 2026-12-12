// import type { RequestHandler, Request, Response } from 'express';
// import { BusinesssUtil } from './businessUtil';

// export class getBusinessController {
//   public static getBusinessData: RequestHandler = async (
//     req: Request,
//     res: Response
//   ): Promise<void> => {
//     try {
//       const userId = req.userId;

//       const [business, industriesList] = await Promise.all([
//         BusinesssUtil.businessMainInfo(userId),
//         BusinesssUtil.industries(),
//       ]);

//       const result = {
//         business,
//         industriesList,
//       };

//       res.status(200).json(result);
//     } catch (error: any) {
//       getBusinessController.handleError(
//         res,
//         error,
//         'fetching getBusinessController data'
//       );
//     }
//   };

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

// export const getSettingsDataController = getBusinessController.getBusinessData;
// export default getBusinessController;

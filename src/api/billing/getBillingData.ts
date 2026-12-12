// import { RequestHandler, Request, Response } from 'express';
// import { BillingUtil } from './billingUtil';
// import { getParam } from '../express-helpers';

// export class BillingController {
//   public static getBranchInvioce: RequestHandler = async (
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

//       const [branchInvoice, branchAddress, branchBillingAddress] = await Promise.all([
//         BillingUtil.getBranchInvoices(branchId),
//         BillingUtil.getBranchAddress(branchId),
//         BillingUtil.getBranchBillingAddress(branchId),
//       ]);

//       const result = {
//         branchInvoice,
//         branchAddress,
//         branchBillingAddress,
//       };

//       res.status(200).json(result);
//     } catch (error) {
//       BillingController.handleError(res, error, 'fetching billing data');
//     }
//   };

//   /**
//    * Unified error handling method
//    */
//   private static handleError(res: Response, error: any, context: string): void {
//     console.error(`❌ Error ${context}:`, error);

//     if (error.message?.includes('not found') || error.message?.includes('No data')) {
//       res.status(404).json({
//         message: `${context} not found`,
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
// export const getBillingDataController = BillingController.getBranchInvioce;

// export default BillingController;

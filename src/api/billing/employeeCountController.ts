// import { RequestHandler, Request, Response } from 'express';
// import {
//   countActiveEmployeesInBranch,
//   countActiveEmployeesInBusiness,
//   getBusinessEmployeeBreakdown,
//   renewExpiredSubscription,
// } from '../private/branch/Owner/createBranch/create-branch';
// import { checkBranchBillingEligibility } from './utils/generalUtils';
// import { getParam } from '../express-helpers';

// export const getBranchEmployeeCount: RequestHandler = async (req: Request, res: Response) => {
//   try {
//     const branchId = getParam(req, 'branchId');

//     const locale = req.locale;

//     if (!branchId) {
//       res.status(400).json({
//         success: false,
//         message: 'Branch ID is required',
//       });
//       return;
//     }

//     const employeeCount = await countActiveEmployeesInBranch(branchId);

//     res.json({
//       success: true,
//       data: {
//         branchId,
//         employeeCount,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error getting branch employee count:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to get branch employee count',
//     });
//   }
// };

// export const getBusinessEmployeeCount: RequestHandler = async (req: Request, res: Response) => {
//   try {
//     // const { businessId } = req.params;

//     const businessId = getParam(req, 'businessId');

//     const locale = req.locale;

//     if (!businessId) {
//       res.status(400).json({
//         success: false,
//         message: 'Business ID is required',
//       });
//       return;
//     }

//     const employeeCount = await countActiveEmployeesInBusiness(businessId);

//     res.json({
//       success: true,
//       data: {
//         businessId,
//         employeeCount,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error getting business employee count:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to get business employee count',
//     });
//   }
// };

// export const getBusinessEmployeeBreakdownHandler: RequestHandler = async (
//   req: Request,
//   res: Response,
// ) => {
//   try {
//     const businessId = getParam(req, 'businessId');

//     const locale = req.locale;

//     if (!businessId) {
//       res.status(400).json({
//         success: false,
//         message: 'Business ID is required',
//       });
//       return;
//     }

//     const breakdown = await getBusinessEmployeeBreakdown(businessId);

//     res.json({
//       success: true,
//       data: breakdown,
//     });
//   } catch (error) {
//     console.error('❌ Error getting business employee breakdown:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to get business employee breakdown',
//     });
//   }
// };

// export const checkBillingEligibilityHandler: RequestHandler = async (
//   req: Request,
//   res: Response,
// ) => {
//   try {
//     // const { businessId } = req.params;

//     const branchId = getParam(req, 'branchId');

//     const locale = req.locale;


//     const counstryCode = req.country;

//     // Validate that at least one ID is provided
//     if (!branchId) {
//       console.warn('⚠️ [checkBillingEligibilityHandler] Missing both businessId and branchId');
//       res.status(400).json({
//         success: false,
//         message: 'Either businessId or branchId is required',
//       });
//       return;
//     }

//     if (branchId) {
//       await renewExpiredSubscription(branchId as string);

//       const eligibility = await checkBranchBillingEligibility(branchId, counstryCode);

//       res.json({
//         success: true,
//         data: eligibility,
//       });
//       return;
//     }

//     console.error(
//       '❌ [checkBillingEligibilityHandler] Unexpected state - no businessId or branchId processed',
//     );

//     res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//     });
//     return;
//   } catch (error: any) {
//     console.error('❌ [checkBillingEligibilityHandler] ERROR:', error);
//     console.error('❌ [checkBillingEligibilityHandler] Error stack:', error.stack);
//     console.error('❌ [checkBillingEligibilityHandler] Error message:', error.message);

//     res.status(500).json({
//       success: false,
//       message: 'Failed to check billing eligibility',
//       error: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };

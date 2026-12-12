// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getParam } from '../express-helpers';

// export const getPaymentMethods: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const userId = req.userId;
//     const branchId = getParam(req, 'branchId');
//     const prisma = await getPrisma();
//     const locale = req.locale;
//     if (!branchId) {
//       res.status(400).json({
//         message: 'Branch ID is required',
//       });
//       return;
//     }

//     if (!userId || !branchId) {
//       res.status(401).json({
//         success: false,
//         message: 'Authentication required',
//       });
//       return;
//     }

//     // Verify user has access to this business
//     const branch = await prisma.branch.findUnique({
//       where: {
//         id: branchId,
//       },
//     });

//     if (!branch) {
//       res.status(403).json({
//         success: false,
//         message: 'Access denied to this business',
//       });
//       return;
//     }

//     const paymentMethods = await prisma.paymentMethod.findMany({
//       where: {
//         branchId: branchId,
//         isActive: true,
//         isDefault: true,
//       },
//       select: {
//         id: true,
//         type: true,
//         brand: true,
//         last4: true,
//         expMonth: true,
//         expYear: true,
//         isDefault: true,
//         billingAddressLine1: true,
//         billingAddressCity: true,
//         billingAddressState: true,
//         billingAddressPostalCode: true,
//         billingAddressCountry: true,
//         createdAt: true,
//       },
//       orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
//     });

//     res.status(200).json({
//       success: true,
//       data: {
//         paymentMethods: paymentMethods.map((pm) => ({
//           ...pm,
//           // Format expiration date
//           expDate:
//             pm.expMonth && pm.expYear
//               ? `${pm.expMonth.toString().padStart(2, '0')}/${pm.expYear.toString().slice(-2)}`
//               : null,
//         })),
//       },
//     });
//   } catch (error: any) {
//     console.error('❌ Error fetching payment methods:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch payment methods.',
//       error: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };

// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../express-helpers';

// export const updateBranchBillingAddress: RequestHandler = async (req, res) => {
//   const branchId = safeParam(req.params['branchId']);
//   const startTime = Date.now();

//   try {
//     const prisma = await getPrisma();
//     // Validate branchId
//     if (!branchId) {
//       console.warn('[updateBranchBillingAddress] ⚠️ Missing branchId', {
//         userId: req.userId,
//         timestamp: new Date().toISOString(),
//       });
//       return res.status(400).json({
//         success: false,
//         error: 'Branch ID is required',
//       });
//     }

//     // Get payload FIRST before using it
//     const addressPayload = req.body;

//     if (!addressPayload || typeof addressPayload !== 'object') {
//       console.warn('[updateBranchBillingAddress] ❌ Invalid address payload', {
//         branchId,
//         payloadType: typeof addressPayload,
//         userId: req.userId,
//       });
//       return res.status(400).json({
//         success: false,
//         error: 'Invalid address data',
//       });
//     }

//     const branch = await prisma.branch.findFirst({
//       where: {
//         id: branchId,
//         business: {
//           userId: req.userId,
//         },
//       },
//       select: { id: true, name: true, businessId: true },
//     });

//     if (!branch) {
//       console.warn('[updateBranchBillingAddress] ⚠️ Branch not found or access denied', {
//         branchId,
//         userId: req.userId,
//         timestamp: new Date().toISOString(),
//       });

//       return res.status(403).json({
//         success: false,
//         error: 'Branch not found or access denied',
//       });
//     }

//     const cleanAddressData = {
//       companyName: addressPayload.companyName?.trim() || null,
//       taxId: addressPayload.taxId?.trim() || null,
//       email: addressPayload.email?.trim() || null,
//       phone: addressPayload.phone?.trim() || null,
//       addressLine1: addressPayload.addressLine1?.trim(),
//       addressLine2: addressPayload.addressLine2?.trim() || null,
//       city: addressPayload.city?.trim(),
//       state: addressPayload.state?.trim() || null,
//       postalCode: addressPayload.postalCode?.trim(),
//       countryCode: addressPayload.countryCode?.toUpperCase(),
//       invoiceFormat: addressPayload.invoiceFormat || 'PDF',
//       paymentTerms: addressPayload.paymentTerms ? Number(addressPayload.paymentTerms) : null,
//       isActive: true,
//     };

//     let operationType: 'update' | 'create' = 'create';

//     const result = await prisma.$transaction(
//       async (tx) => {
//         const existingAddress = await tx.billingAddress.findFirst({
//           where: {
//             branchId: branchId,
//             isActive: true,
//           },
//           select: {
//             id: true,
//             companyName: true,
//             addressLine1: true,
//             city: true,
//             countryCode: true,
//           },
//         });

//         if (existingAddress) {
//           operationType = 'update';

//           // Deactivate the old address
//           await tx.billingAddress.update({
//             where: { id: existingAddress.id },
//             data: { isActive: false },
//           });

//           // Create new address with branchId
//           const newAddress = await tx.billingAddress.create({
//             data: {
//               ...cleanAddressData,
//               branchId: branchId, // This was missing!
//             },
//           });

//           return newAddress;
//         } else {
//           operationType = 'create';

//           const createdAddress = await tx.billingAddress.create({
//             data: {
//               ...cleanAddressData,
//               branchId: branchId,
//             },
//           });

//           return createdAddress;
//         }
//       },
//       {
//         timeout: 10000, // 10 second timeout
//         isolationLevel: 'ReadCommitted',
//       },
//     );

//     const totalDuration = Date.now() - startTime;

//     return res.status(200).json(result);
//   } catch (error) {
//     const errorDuration = Date.now() - startTime;

//     console.error('[updateBranchBillingAddress] ❌ Error occurred', {
//       branchId,
//       userId: req.userId,
//       errorDuration: `${errorDuration}ms`,
//       error:
//         error instanceof Error
//           ? {
//               name: error.name,
//               message: error.message,
//               stack: process.env['NODE_ENV'] === 'development' ? error.stack : undefined,
//             }
//           : error,
//       timestamp: new Date().toISOString(),
//     });

//     // Handle specific Prisma errors
//     if (error instanceof Error) {
//       // Prisma foreign key constraint
//       if (error.message.includes('Foreign key constraint failed')) {
//         console.error('[updateBranchBillingAddress] 🔗 Foreign key constraint failed', {
//           branchId,
//           error: error.message,
//         });
//         return res.status(400).json({
//           success: false,
//           error: 'Invalid branch reference. The branch may not exist.',
//         });
//       }

//       // Prisma unique constraint
//       if (error.message.includes('Unique constraint failed')) {
//         console.error('[updateBranchBillingAddress] 🔑 Unique constraint violation', {
//           branchId,
//           error: error.message,
//         });
//         return res.status(409).json({
//           success: false,
//           error: 'A billing address already exists for this branch',
//         });
//       }

//       // Database connection error
//       if (error.message.includes('connect') || error.message.includes('connection')) {
//         console.error('[updateBranchBillingAddress] 💾 Database connection error', {
//           branchId,
//           error: error.message,
//         });
//         return res.status(503).json({
//           success: false,
//           error: 'Database service temporarily unavailable. Please try again.',
//         });
//       }

//       // Prisma validation error
//       if (error.message.includes('Invalid value')) {
//         console.error('[updateBranchBillingAddress] 🔧 Invalid data format', {
//           branchId,
//           error: error.message,
//         });
//         return res.status(400).json({
//           success: false,
//           error: 'Invalid data format. Please check your input.',
//         });
//       }
//     }

//     // Generic error response
//     const errorReference = `ERR_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

//     return res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       reference: errorReference,
//       message: 'An unexpected error occurred. Our team has been notified.',
//       details:
//         process.env['NODE_ENV'] === 'development'
//           ? {
//               message: error instanceof Error ? error.message : 'Unknown error',
//               stack: error instanceof Error ? error.stack : undefined,
//             }
//           : undefined,
//     });
//   }
// };

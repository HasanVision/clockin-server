// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { BusinessInfoSchema } from '../../../../../zod';
// import { safeParam } from '../../../../express-helpers';

// export const updateBusinessInfo: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const businessId = safeParam(req.params['businessId']);
//   const prisma = await getPrisma();
//   if (!businessId) {
//     console.warn('⚠️ Missing required parameters: businessId');
//     res.status(400).json({
//       message: 'businessId is required',
//     });
//     return;
//   }

//   // ✅ Validate form data using Zod
//   const parseResult = BusinessInfoSchema.safeParse(req.body);

//   if (!parseResult.success) {
//     console.warn('⚠️ Validation failed:', parseResult.error.format());
//     res.status(400).json({
//       message: 'Invalid business data',
//       errors: parseResult.error.format(),
//     });
//     return;
//   }

//   // ✅ Extract validated data
//   const formData = parseResult.data;

//   try {
//     const updates = await prisma.business.update({
//       where: { id: businessId },
//       data: {
//         businessName: formData.businessName ?? null,
//         businessDescription: formData.businessDescription ?? null,
//         registrationNo: formData.registrationNo ?? null,
//         dateOfRegistration: formData.dateOfRegistration,
//       },
//     });

//     res.status(200).json(updates);
//   } catch (error) {
//     console.error('❌ [updateBusinessInfo] Error:', error);
//     res.status(500).json({
//       message: 'Failed to update business info',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

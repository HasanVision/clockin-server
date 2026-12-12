// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// /**
//  * ✅ Upsert business type selection
//  * @route POST /api/business/:businessId/business-type
//  */
// export const postBusinessType: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   // const businessId = req.params['businessId'];
//   const prisma = await getPrisma();
//   const businessId = safeParam(req.params['businessId']);

//   const { businessTypeId } = req.body;

//   if (!businessId || !businessTypeId) {
//     console.warn('⚠️ Missing required parameters');
//     res.status(400).json({
//       message: 'Both businessId and businessTypeId are required',
//     });
//     return;
//   }

//   try {
//     // 1. First verify the business exists
//     const businessExists = await prisma.business.findUnique({
//       where: { id: businessId },
//     });

//     if (!businessExists) {
//       res.status(404).json({ message: 'Business not found' });
//       return;
//     }

//     // 2. Verify the business type exists
//     const typeExists = await prisma.businessType.findUnique({
//       where: { id: businessTypeId },
//     });

//     if (!typeExists) {
//       res.status(404).json({ message: 'Business type not found' });
//       return;
//     }

//     // 3. Upsert the relationship
//     const result = await prisma.businessBusinessType.upsert({
//       where: {
//         businessId,
//       },
//       update: {
//         businessTypeId,
//         updatedAt: new Date(),
//       },
//       create: {
//         businessId,
//         businessTypeId,
//       },
//     });

//     res.status(200).json(result);
//   } catch (error) {
//     console.error('❌ Error processing business type:', error);
//     res.status(500).json({
//       message: 'Failed to process business type',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

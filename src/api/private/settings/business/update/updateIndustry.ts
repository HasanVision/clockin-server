// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// /**
//  * ✅ update business industry selection
//  * @route POST /api/branch/:businessId/industry
//  */
// export const updateIndustry: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const businessId = safeParam(req.params['businessId']);
//   const { industryId } = req.body;
//   const prisma = await getPrisma();
//   if (!businessId || !industryId) {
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

//     // 2. Verify the industry exists
//     const industryExists = await prisma.industry.findUnique({
//       where: { id: industryId },
//     });

//     if (!industryExists) {
//       res.status(404).json({ message: 'industry not found' });
//       return;
//     }

//     const result = await prisma.business.update({
//       where: { id: businessId },
//       data: {
//         industryId,
//       },
//       select: { industry: true },
//     });
//     const response = {
//       id: result.industry?.id,
//       name: result.industry?.name,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error processing Industry:', error);
//     res.status(500).json({
//       message: 'Failed to process Industry',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

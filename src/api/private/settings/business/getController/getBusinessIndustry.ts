// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// /**
//  * ✅ Get a business's selected industry
//  * @route GET /branches/:businessId
//  */
// export const getBusinessIndustry: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const businessId = safeParam(req.params['businessId']);
//   const prisma = await getPrisma();
//   if (!businessId) {
//     console.warn('⚠️ Missing businessId in request.');
//     res.status(400).json({ message: 'Business ID is required' });
//     return;
//   }

//   try {
//     const businessIndustry = await prisma.business.findUnique({
//       where: { id: businessId },

//       select: { industry: { select: { id: true, name: true } } },
//     });

//     if (!businessIndustry) {
//       res.status(200).json({ message: 'Business industry not found' });
//       return;
//     }

//     const response = {
//       id: businessIndustry.industry?.id,
//       name: businessIndustry.industry?.name,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error fetching business industry:', error);
//     res.status(500).json({ message: 'Failed to fetch business industry.', error });
//   }
// };

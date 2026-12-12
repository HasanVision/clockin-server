// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// /**
//  * ✅ Get a All business types b
//  * @route GET /branches/:businessId
//  */
// export const getBusinessTypes: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const businessId = req.params['businessId'];
//   const prisma = await getPrisma();
//   if (!businessId) {
//     console.warn('⚠️ Missing businessId in request.');
//     res.status(400).json({ message: 'BrabusinessIdn ID is required' });
//     return;
//   }

//   try {
//     const businessType = await prisma.businessType.findMany({});

//     if (!businessType) {
//       console.warn(`❌ businessType not found )`);
//       res.status(404).json({ message: 'Branch not found' });
//       return;
//     }

//     res.status(200).json(businessType);
//   } catch (error) {
//     console.error('❌ Error fetching businessType:', error);
//     res.status(500).json({ message: 'Failed to fetch businessType.', error });
//   }
// };

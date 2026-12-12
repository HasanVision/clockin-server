// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';


// export const getBusinessBusinessType: RequestHandler = async (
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
//     const businessBusinessType = await prisma.businessBusinessType.findUnique({
//       where: { businessId },
//       select: {
//         businessType: {
//           select: {
//             id: true,
//             name: true,
//             description: true,
//             taxationDescription: true,
//             liabilityDescription: true,
//           },
//         },
//       },
//     });

//     if (!businessBusinessType) {
//       console.warn(`❌ No business business type found for business ID: ${businessId}`);
//       res.status(404).json({ message: 'Business business type not found' });
//       return;
//     }

//     res.status(200).json(businessBusinessType);
//   } catch (error) {
//     console.error('❌ Error fetching business type:', error);
//     res.status(500).json({ message: 'Failed to fetch business type.', error });
//   }
// };

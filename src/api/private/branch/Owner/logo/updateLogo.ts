// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// export const updateLogo: RequestHandler = async (req, res) => {
//   const { logoUrl } = req.body;
//   const businessId = safeParam(req.params['businessId']);
//   const prisma = await getPrisma();
//   try {
//     await prisma.businessLogo.updateMany({
//       where: {
//         businessId,
//         isActive: true,
//       },
//       data: { isActive: false },
//     });

//     const fileName = logoUrl.split('/').pop()?.split('?')[0] || '';
//     const fileType = 'image/*'; // BUG: should extract real file type if possible

//     const newLogo = await prisma.businessLogo.create({
//       data: {
//         business: { connect: { id: businessId } },
//         fileName,
//         fileType,
//         url: logoUrl,
//         isActive: true,
//       },
//     });

//     res.json(newLogo);
//   } catch (error) {
//     console.error('❌ Error updating logo:', error);
//     res.status(500).json({ error: 'Failed to update logo image.' });
//   }
// };

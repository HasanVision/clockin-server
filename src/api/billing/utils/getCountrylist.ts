// // country.controller.ts
// import { RequestHandler } from 'express';
// import{ prisma} from '@prisma/db';

// export const getCountryList: RequestHandler = async (req, res) => {
//   try {
//     const countries = await prisma.country.findMany({
//       where: {
//         isActive: true,
//       },
//       include: {
//         currency: {
//           select: {
//             code: true,
//             name: true,
//             symbol: true,
//             precision: true,
//           },
//         },
//       },
//       orderBy: {
//         name: 'asc',
//       },
//     });

//     res.status(200).json({
//       success: true,
//       data: {
//         countries,
//       },
//     });
//   } catch (error: any) {
//     console.error('❌ Error fetching country list:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch country list',
//       error:
//         process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };

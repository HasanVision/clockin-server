// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// export const getBranchWeekend: RequestHandler = async (req, res) => {
//   try {
//     const branchId = safeParam(req.params['branchId']);
//     const prisma = await getPrisma();
//     if (!branchId) {
//       console.warn('⚠️ branchId not provided in params');
//       res.status(400).json({ message: 'branchId parameter is required' });
//       return;
//     }

//     const weekends = await prisma.branchWeekend.findMany({
//       where: { branchId },
//     });

//     // If no weekend entries, just return an empty array
//     const result = weekends.length ? weekends : [];

//     res.status(200).json(result);
//   } catch (error) {
//     console.error('❌ Error fetching branch weekends:', error);
//     res.status(500).json({
//       message: 'Failed to fetch branch weekends!',
//       error: error instanceof Error ? error.message : error,
//     });
//   }
// };

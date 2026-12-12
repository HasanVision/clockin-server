// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const getEmploymentStatuses: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const employementStatuses = await prisma.employmentStatus.findMany({
//       where: {
//         id: {
//           not: 1,
//         },
//       },
//       select: {
//         id: true,
//         status: true,
//         description: true,
//       },
//       orderBy: {
//         id: 'asc',
//       },
//     });

//     const response = {
//       message: 'employementStatuses fetched successfully.',
//       data: employementStatuses,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('Error fetching employementStatuses:', error);

//     res.status(500).json({
//       message: 'Failed to fetch employementStatuses.',
//       error: error instanceof Error ? error.message : 'Unknown error occurred.',
//     });
//   }
// };

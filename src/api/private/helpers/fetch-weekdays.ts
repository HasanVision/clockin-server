// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const fetchWeekdays: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const weekdays = await prisma.weekday.findMany({
//       select: {
//         id: true,
//         name: true,
//       },
//       orderBy: {
//         id: 'asc',
//       },
//     });

//     res.status(200).json({
//       message: 'Weekdays fetched successfully.',
//       data: weekdays,
//     });
//   } catch (error) {
//     console.error('Error fetching weekdays:', error);

//     res.status(500).json({
//       message: 'Failed to fetch weekdays.',
//       error: error instanceof Error ? error.message : 'Unknown error occurred.',
//     });
//   }
// };

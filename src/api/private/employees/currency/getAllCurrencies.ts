// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const getCurrencies: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const currencies = await prisma.currencyConfig.findMany({
//       orderBy: { code: 'asc' },
//     });

//     res.status(200).json(currencies);
//   } catch (error) {
//     console.error('[API] ❌ Error fetching currencies:', error);

//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch currency list.',
//       error: error instanceof Error ? error.message : error,
//     });
//   }
// };

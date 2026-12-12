// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const branchWeekendByProfileId = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { selectedProfileId: profileId } = req.auth;
//     const prisma = await getPrisma();
//     const employeeWeekend = await prisma.employee.findFirst({
//       where: { profileId },
//       select: {
//         id: true,
//         branch: { select: { BranchWeekend: true } },
//       },
//     });

//     if (!employeeWeekend) {
//       res.status(404).json({ error: 'Employee not found' });
//       return;
//     }

//     const response = {
//       success: true,
//       weekend: employeeWeekend || [],
//       message: 'employeeWeekend',
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('Error processing request:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

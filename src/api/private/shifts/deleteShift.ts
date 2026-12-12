// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getEmployeeCountForShift } from './utils/shiftEmployeeCount';
// import { safeParam } from '../../express-helpers';

// export const deleteShift: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   const shiftId = safeParam(req.params['shiftId']);
//   const prisma = await getPrisma();
//   if (!shiftId) {
//     res.status(400).json({
//       success: false,
//       error: 'Shift ID is required',
//     });
//     return;
//   }

//   try {
//     const employeeCount = await getEmployeeCountForShift(shiftId);

//     if (employeeCount > 0) {
//       const message = `This shift cannot be deleted. There ${
//         employeeCount === 1 ? 'is' : 'are'
//       } ${employeeCount} active ${employeeCount === 1 ? 'employee' : 'employees'} assigned to it.`;

//       res.status(200).json({
//         success: true,
//         prevented: true,
//         message,
//       });
//       return;
//     }

//     const shiftDetails = await prisma.shiftTemplate.delete({
//       where: { id: shiftId },
//     });

//     if (!shiftDetails) {
//       console.warn('⚠️ Shift not found with ID:', shiftId);
//       res.status(200).json({
//         success: true,
//         prevented: true,
//         message: 'No shift was deleted because it does not exist.',
//       });
//       return;
//     }

//     const response = {
//       success: true,
//       prevented: false,
//       message: 'Shift deleted successfully.',
//     };

//     console.dir(response, { depth: null, colors: true });

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error:', error instanceof Error ? error.stack : error);
//     res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

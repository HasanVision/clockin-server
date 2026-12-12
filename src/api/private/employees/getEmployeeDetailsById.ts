// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getEmployeeProfileImage } from './getEmployeeProfileImage';
// import { EmployeeStatusResponse } from '../../../zod';
// import { safeParam } from '../../express-helpers';

// export const getBasicEmployeeDetails: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const employeeId = safeParam(req.params['employeeId']);

//     const employeeData = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       include: { branch: true, profile: true },
//     });

//     if (!employeeData) {
//       res.status(404).json({ message: 'Employee not found' });
//       return;
//     }

//     const status = await prisma.employeeEmploymentStatus.findFirst({
//       where: { employeeId },
//       include: {
//         employmentStatus: true,
//       },
//       orderBy: { createdAt: 'desc' },
//     });

//     if (!status) {
//       console.warn(`[Request No status found for employee`, {
//         employeeId,
//       });
//       res.status(404).json({ message: 'No status found' });
//       return;
//     }

//     const statusResponse: EmployeeStatusResponse = {
//       id: status.id,
//       status: status.employmentStatus.status,
//       description: status.employmentStatus.description || null,
//       createdAt: status.createdAt,
//     };

//     const profileImage = await getEmployeeProfileImage(employeeData.profile.id);

//     const response = {
//       ...employeeData,
//       profileImageUrl: profileImage,
//       status: statusResponse,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('[getBasicEmployeeDetails]Error fetching employee details:', error);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

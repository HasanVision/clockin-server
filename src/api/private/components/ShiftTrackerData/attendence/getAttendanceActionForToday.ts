// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { AttendenceActionResponseSchema } from '../../../../../zod';

// const getAttendanceActionForToday = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const date = req.query['today'];
//     const { selectedProfileId: profileId } = req.auth;
//     const prisma = await getPrisma();
//     if (!profileId) {
//       res.status(400).json({ error: 'No profile selected' });
//       return;
//     }

//     const employee = await prisma.employee.findUnique({
//       where: { profileId },
//       select: { id: true },
//     });

//     if (!employee) {
//       return;
//     }

//     const trackerAction = await prisma.shiftAttendanceAction.findMany({
//       where: {
//         employeeId: employee.id,
//         createdAt: {
//           gte: new Date(date + 'T00:00:00.000Z'), // Start of the day
//           lt: new Date(date + 'T23:59:59.999Z'), // End of the day
//         },
//       },
//       select: {
//         id: true,
//         employeeId: true,
//         createdAt: true,
//         shiftTemplateDayId: true,
//         estimatedArrivalTime: true,
//         note: true,
//         acknowledgementStatus: true,
//         attendanceAction: true,
//         managerNote: true,
//         acknowledgedAt: true,
//       },
//       orderBy: { createdAt: 'desc' },
//     });

//     const responseObj = {
//       success: true,
//       message: `..................successfully`,
//       data: trackerAction,
//     };

//     const parseResult = AttendenceActionResponseSchema.safeParse(responseObj);

//     if (!parseResult.success) {
//       console.error('Response validation failed', parseResult.error.format());
//       res.status(500).json({ error: 'Server response shape invalid' });
//       return;
//     }

//     // ✅ Send parsed data
//     res.status(201).json(parseResult.data);
//   } catch (error) {
//     console.error('Error fetching shift actions:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default getAttendanceActionForToday;

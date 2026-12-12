// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { notificationService } from '../../notifications/setup/notification-setup';
// import crypto from 'crypto';
// import {
//   CreateAttendenceActionResponseSchema,
//   CreateShiftAttendanceActionSchema,
// } from '../../../../../zod';

// const createAttendenceAction = async (req: Request, res: Response): Promise<void> => {
//   const prisma = await getPrisma();

//   try {
//     const { selectedProfileId: profileId } = req.auth;
//     const userId = req.userId;

//     const validationResult = CreateShiftAttendanceActionSchema.safeParse(req.body);
//     if (!validationResult.success) {
//       res.status(400).json({
//         error: 'Invalid request data',
//         details: validationResult.error,
//       });
//       return;
//     }

//     const { shiftTemplateDayId, estimatedArrivalTime, note, attendanceAction, timestamp } =
//       validationResult.data;

//     const employee = await prisma.employee.findUnique({
//       where: { profileId },
//       select: {
//         id: true,
//         profile: {
//           select: {
//             user: {
//               select: {
//                 firstName: true,
//                 lastName: true,
//               },
//             },
//           },
//         },
//       },
//     });

//     if (!employee) {
//       res.status(400).json({ error: 'No profile selected' });
//       return;
//     }

//     // Check if shift template day exists
//     const shiftTemplateDay = await prisma.shiftDayTemplate.findUnique({
//       where: { id: shiftTemplateDayId },
//     });

//     if (!shiftTemplateDay) {
//       res.status(404).json({ error: 'Shift template day not found' });
//       return;
//     }

//     const attendanceActionRecord = await prisma.$transaction(async (tx) => {
//       const record = await tx.shiftAttendanceAction.create({
//         data: {
//           employeeId: employee.id,
//           createdAt: timestamp,
//           shiftTemplateDayId: shiftTemplateDayId,
//           estimatedArrivalTime: estimatedArrivalTime ? new Date(estimatedArrivalTime) : null,
//           note: note,
//           acknowledgementStatus: 'PENDING',
//           attendanceAction,
//           managerNote: null,
//           acknowledgedAt: null,
//         },
//       });

//       return record;
//     });

//     try {
//       const token = crypto.randomUUID();
//       await notificationService.sendNotification(
//         'SHIFT_ATTENDANCE',
//         {
//           employeeId: employee.id,
//           employeeName: `${employee.profile.user.firstName} ${employee.profile.user.lastName}`,
//           attendanceAction: attendanceAction,
//           estimatedArrivalTime: estimatedArrivalTime,
//           note: note,
//           shiftTemplateDayId: shiftTemplateDayId,
//           timestamp,
//           attendanceActionId: attendanceActionRecord.id,
//         },
//         {
//           senderUserId: userId,
//           token,
//         },
//       );
//     } catch (notificationError) {
//       console.error(` ⚠️ Notification failed but continuing`);
//       // Optionally: track this in monitoring
//     }

//     const responseObj = {
//       success: true,
//       message: `${attendanceAction.toLowerCase()} report submitted successfully`,
//       data: attendanceActionRecord,
//     };

//     const parseResult = CreateAttendenceActionResponseSchema.safeParse(responseObj);

//     if (!parseResult.success) {
//       console.error(` ❌ Response validation failed`);
//       res.status(500).json({ error: 'Server response shape invalid' });
//       return;
//     }

//     res.status(201).json(parseResult.data);
//   } catch (error) {
//     console.error(`🔥 Unexpected error creating shift action`, error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default createAttendenceAction;

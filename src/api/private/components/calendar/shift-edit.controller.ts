// import { Request, Response } from 'express';
// import { ShiftEditService } from './shift-edit.service';
// import { AppError } from './error-handler';
// import { getPrisma } from 'src/db/prisma.service';
// import { EmployeeDataUtil } from '../../employees/employmentDetails/getData/getEmployeeData';
// import { safeParam } from '../../../express-helpers';

// export class ShiftEditController {
//   private shiftEditService: ShiftEditService;

//   constructor() {
//     this.shiftEditService = new ShiftEditService();
//   }

//   /**
//    * Update shift times and break times
//    */
//   public updateShiftTimes = async (req: Request, res: Response): Promise<void> => {
//     const prisma = await getPrisma();
//     const startTime = Date.now();
//     const logPrefix = `[ShiftEditController][updateShiftTimes][${new Date().toISOString()}]`;

//     try {
//       // const { shiftId } = req.params;

//       const shiftId = safeParam(req.params['shiftId']);

//       const { startTime: bodyStartTime, endTime, breaks = [], changeReason } = req.body;
//       const profileId = req.profileId;

//       if (!shiftId) {
//         res.status(400).json({
//           success: false,
//           message: 'Shift ID is required',
//         });
//         return;
//       }

//       if (!profileId) {
//         res.status(401).json({
//           success: false,
//           message: 'Unauthorized',
//         });
//         return;
//       }

//       const profile = await prisma.profile.findUnique({
//         where: { id: profileId },
//         select: { profileRole: true },
//       });

//       if (!profile) {
//         res.status(404).json({
//           success: false,
//           message: 'Profile not found',
//         });
//         return;
//       }

//       const manager = await prisma.branchManager.findFirst({
//         where: {
//           profileId,
//           managerStatus: 'ACTIVE',
//         },
//         select: {
//           id: true,
//         },
//       });

//       const updateData = {
//         shiftId,
//         startTime: bodyStartTime,
//         endTime,
//         breaks,
//         changeReason,
//       };

//       let result;

//       if (
//         profile.profileRole === 'OWNER' ||
//         profile.profileRole === 'MANAGER' ||
//         profile.profileRole === 'SELFEMPLOYED'
//       ) {
//         if (!manager?.id && profile.profileRole !== 'SELFEMPLOYED') {
//           res.status(403).json({
//             success: false,
//             message: 'Only managers can update this shift directly',
//           });
//           return;
//         }

//         result = await this.shiftEditService.updateShiftTimesForManagerAndSelfEmployed(
//           updateData,
//           profileId,
//           manager?.id ?? profileId,
//         );
//       } else {
//         result = await this.shiftEditService.createShiftEditRequestForEmployee(
//           updateData,
//           profileId,
//         );
//       }

//       if (!result.success) {
//         console.warn(`${logPrefix} ⚠️ Validation failed`, {
//           message: result.message,
//           errors: result.errors,
//         });

//         res.status(200).json({
//           success: false,
//           message: result.message,
//           errors: result.errors,
//           warnings: result.warnings,
//         });

//         return;
//       }

//       const shift = await prisma.actualShift.findUnique({
//         where: { id: shiftId },
//         include: {
//           employee: true,
//         },
//       });

//       const employeeId = shift?.employee?.id;

//       let updatedShiftEdits = null;

//       if (employeeId) {
//         updatedShiftEdits = await EmployeeDataUtil.employeeShiftEdits(employeeId);
//       }

//       res.status(200).json({
//         success: true,
//         message: result.message,
//         data: updatedShiftEdits ?? result.data,
//         warnings: result.warnings,
//       });
//     } catch (error) {
//       const totalDuration = Date.now() - startTime;

//       console.error(`${logPrefix} 🔥 Unexpected error after ${totalDuration}ms`, {
//         error,
//         message: error instanceof Error ? error.message : 'Unknown error',
//         stack: error instanceof Error ? error.stack : undefined,
//         body: req.body,
//         params: req.params,
//       });

//       if (error instanceof AppError) {
//         res.status(error.statusCode).json({
//           success: false,
//           message: error.message,
//         });
//         return;
//       }

//       res.status(500).json({
//         success: false,
//         message: 'Failed to update shift times',
//       });
//     }
//   };

//   /**
//    * Validate shift time changes before applying
//    */
//   public validateShiftTimeChanges = async (req: Request, res: Response): Promise<void> => {
//     const startTime = Date.now();
//     const logPrefix = `[ShiftEditController][validateShiftTimeChanges][${new Date().toISOString()}]`;

//     try {
//       const shiftId = safeParam(req.params['shiftId']);
//       const updateData = req.body;

//       if (!shiftId) {
//         console.warn(`${logPrefix} ⚠️ Missing shiftId`);
//         throw new AppError('Shift ID is required', 400);
//       }

//       const validationResult = await this.shiftEditService.validateShiftTimeChanges(
//         shiftId,
//         updateData,
//       );

//       const responsePayload = {
//         success: true,
//         data: validationResult,
//       };

//       res.status(200).json(responsePayload);
//     } catch (error) {
//       const totalDuration = Date.now() - startTime;

//       if (error instanceof AppError) {
//         console.warn(`${logPrefix} ⚠️ Validation failed after ${totalDuration}ms:`, {
//           message: error.message,
//           statusCode: error.statusCode,
//           shiftId: req.params['shiftId'],
//         });
//         res.status(error.statusCode).json({
//           success: false,
//           message: error.message,
//         });
//       } else {
//         console.error(`${logPrefix} 🔥 Unexpected validation error after ${totalDuration}ms:`, {
//           error,
//           message: error instanceof Error ? error.message : 'Unknown error',
//           stack: error instanceof Error ? error.stack : undefined,
//           shiftId: req.params['shiftId'],
//         });
//         res.status(500).json({
//           success: false,
//           message: 'Internal server error',
//         });
//       }
//     }
//   };
// }

// // shift-edit.service.ts
// import { AppError } from './error-handler';
// import { getPrisma } from 'src/db/prisma.service';
// import { sendShiftAutoAppliedEmail } from './sendShiftAutoAppliedEmail';

// export interface ShiftTimeUpdateData {
//   shiftId: string;
//   startTime: Date | string;
//   endTime: Date | string | null;
//   breaks: BreakTimeUpdate[];
//   changeReason?: string;
// }

// export interface BreakTimeUpdate {
//   breakId: string;
//   startBreakTime: Date | string | null;
//   endBreakTime: Date | string | null;
// }

// export interface ValidationResult {
//   isValid: boolean;
//   errors: string[];
//   warnings: string[];
// }

// export interface ShiftEditResult {
//   success: boolean;
//   message: string;
//   data?: any;
//   errors?: string[];
//   warnings?: string[];
// }

// export class ShiftEditService {
//   public async updateShiftTimesForManagerAndSelfEmployed(
//     updateData: ShiftTimeUpdateData,
//     profileId: string,
//     managerId: string,
//     auditContext?: {
//       ipAddress?: string;
//       userAgent?: string;
//       requestId?: string;
//     },
//   ): Promise<ShiftEditResult> {
//     const prisma = await getPrisma();
//     const startLogTime = Date.now();
//     const logPrefix = `[ShiftEditService][managerUpdate][${new Date().toISOString()}]`;

//     const {
//       shiftId,
//       startTime: newStartTime,
//       endTime: newEndTime,
//       breaks = [],
//       changeReason,
//     } = updateData;

//     const validation = await this.validateShiftTimeChanges(shiftId, updateData);

//     if (!validation.isValid) {
//       console.warn(`${logPrefix} ⚠️ Validation failed`, {
//         errors: validation.errors,
//         warnings: validation.warnings,
//       });

//       return {
//         success: false,
//         message: validation.errors[0] || 'Shift validation failed',
//         errors: validation.errors,
//         warnings: validation.warnings,
//       };
//     }

//     const parsedStartTime = this.parseDate(newStartTime)!;
//     const parsedEndTime = this.parseDate(newEndTime);

//     const parsedBreaks = breaks.map((breakUpdate) => ({
//       ...breakUpdate,
//       startBreakTime: this.parseDate(breakUpdate.startBreakTime),
//       endBreakTime: this.parseDate(breakUpdate.endBreakTime),
//     }));

//     const existingShift = await prisma.actualShift.findUnique({
//       where: { id: shiftId },
//       include: {
//         employee: { include: { branch: true } },
//         payDate: true,
//         actualBreaks: true,
//         profile: true,
//       },
//     });

//     if (!existingShift) {
//       console.error(`${logPrefix} ❌ Shift not found`, { shiftId });
//       throw new AppError('Shift not found', 404);
//     }

//     if (!existingShift.endTime) {
//       console.error(`${logPrefix} ❌ Shift not found`, { shiftId });
//       throw new AppError('Shift not found', 404);
//     }

//     const existingPendingRequest = await prisma.shiftEditRequest.findFirst({
//       where: {
//         actualShiftId: shiftId,
//         editStatus: 'PENDING',
//       },
//       include: {
//         ShiftEditBreakDispute: true,
//       },
//     });

//     let shiftEditRequest;

//     if (existingPendingRequest) {
//       shiftEditRequest = await prisma.shiftEditRequest.update({
//         where: { id: existingPendingRequest.id },
//         data: {
//           editStatus: 'AUTO_APPLIED',
//           resolvedById: managerId,
//           resolutionNote: changeReason || 'Auto applied by manager override',
//           resolvedAt: new Date(),
//           disputedShiftStartTime: parsedStartTime,
//           disputedShiftEndTime: parsedEndTime,
//           adjustedStartTime: parsedStartTime,
//           adjustedEndTime: parsedEndTime,
//           reason: changeReason || existingPendingRequest.reason,
//         },
//       });
//     } else {
//       shiftEditRequest = await prisma.shiftEditRequest.create({
//         data: {
//           actualShiftId: shiftId,
//           initiatedByProfileId: profileId,
//           resolvedById: managerId,
//           resolutionNote: changeReason || 'Auto applied',
//           resolvedAt: new Date(),
//           initiatedByType: managerId ? 'MANAGER' : 'EMPLOYEE',
//           reason: changeReason || 'Auto Applied',
//           editStatus: 'AUTO_APPLIED',
//           originalShiftStartTime: existingShift.startTime,
//           originalShiftEndTime: existingShift.endTime,
//           disputedShiftStartTime: parsedStartTime,
//           disputedShiftEndTime: parsedEndTime,
//           adjustedStartTime: parsedStartTime,
//           adjustedEndTime: parsedEndTime,
//         },
//       });
//     }

//     const breakDisputes = [];

//     for (const breakUpdate of parsedBreaks) {
//       const existingBreak = existingShift.actualBreaks.find(
//         (breakItem) => breakItem.id === breakUpdate.breakId,
//       );

//       if (!existingBreak) {
//         console.error(`${logPrefix} ❌ Break not found`, {
//           breakId: breakUpdate.breakId,
//         });

//         throw new AppError(`Break with ID ${breakUpdate.breakId} not found`, 404);
//       }

//       const existingBreakDispute = await prisma.shiftEditBreakDispute.findFirst({
//         where: {
//           shiftEditId: shiftEditRequest.id,
//           breakId: breakUpdate.breakId,
//         },
//       });

//       let breakDispute;

//       if (existingBreakDispute) {
//         breakDispute = await prisma.shiftEditBreakDispute.update({
//           where: { id: existingBreakDispute.id },
//           data: {
//             editStatus: 'AUTO_APPLIED',
//             disputedStart: breakUpdate.startBreakTime,
//             disputedEnd: breakUpdate.endBreakTime,
//             adjustedStart: breakUpdate.startBreakTime,
//             adjustedEnd: breakUpdate.endBreakTime,
//           },
//         });
//       } else {
//         breakDispute = await prisma.shiftEditBreakDispute.create({
//           data: {
//             shiftEditId: shiftEditRequest.id,
//             breakId: breakUpdate.breakId,
//             editStatus: 'AUTO_APPLIED',
//             originalStart: existingBreak.startBreakTime,
//             originalEnd: existingBreak.endBreakTime,
//             disputedStart: breakUpdate.startBreakTime,
//             disputedEnd: breakUpdate.endBreakTime,
//             adjustedStart: breakUpdate.startBreakTime,
//             adjustedEnd: breakUpdate.endBreakTime,
//           },
//         });
//       }

//       breakDisputes.push(breakDispute);

//       if (!breakUpdate.startBreakTime) {
//         console.warn(`${logPrefix} ⚠️ Missing break start time`, {
//           breakId: breakUpdate.breakId,
//         });

//         throw new AppError(`Break ${breakUpdate.breakId} start time is required`, 400);
//       }

//       await prisma.actualBreak.update({
//         where: { id: breakUpdate.breakId },
//         data: {
//           startBreakTime: breakUpdate.startBreakTime,
//           endBreakTime: breakUpdate.endBreakTime,
//           updatedAt: new Date(),
//         },
//       });
//     }

//     const updatedShift = await prisma.actualShift.update({
//       where: { id: shiftId },
//       data: {
//         startTime: parsedStartTime,
//         endTime: parsedEndTime,
//         // updatedAt: new Date(),
//       },
//       include: {
//         actualBreaks: true,
//       },
//     });

//     const manager = await prisma.branchManager.findUnique({
//       where: { id: managerId },
//       select: { profile: { select: { profileName: true } } },
//     });

//     const managerName = manager?.profile.profileName;

//     // Get employee email and details
//     const employeeProfile = await prisma.profile.findUnique({
//       where: { id: existingShift.profileId },
//       include: {
//         user: {
//           include: {
//             UserEmail: {
//               where: { type: 'PRIMARY' },
//               select: { email: true },
//             },
//           },
//         },
//       },
//     });

//     const employeeEmail = employeeProfile?.user?.UserEmail?.[0]?.email;

//     // Get break changes
//     const breakChanges = [];
//     for (const breakUpdate of parsedBreaks) {
//       const existingBreak = existingShift.actualBreaks.find((b) => b.id === breakUpdate.breakId);
//       if (
//         existingBreak &&
//         (existingBreak.startBreakTime?.getTime() !== breakUpdate.startBreakTime?.getTime() ||
//           existingBreak.endBreakTime?.getTime() !== breakUpdate.endBreakTime?.getTime())
//       ) {
//         breakChanges.push({
//           breakName: existingBreak.breakName || 'Break',
//           originalStart: existingBreak.startBreakTime,
//           originalEnd: existingBreak.endBreakTime,
//           newStart: breakUpdate.startBreakTime,
//           newEnd: breakUpdate.endBreakTime,
//         });
//       }
//     }

//     if (employeeEmail) {
//       sendShiftAutoAppliedEmail({
//         employeeEmail,
//         employeeId: existingShift.employeeId,
//         branchId: existingShift.employee.branchId,
//         employeeName: `${employeeProfile.user.firstName} ${employeeProfile.user.lastName}`,
//         managerName: managerName ? managerName : 'Manager', // You can fetch the actual manager name
//         companyName: existingShift.employee.branch?.name || 'Your Company',
//         shiftDate: existingShift.startTime,
//         originalStartTime: existingShift.startTime,
//         originalEndTime: existingShift.endTime,
//         newStartTime: parsedStartTime,
//         newEndTime: parsedEndTime,
//         changeReason: changeReason || null,
//         branchName: existingShift.employee.branch?.name || 'Unknown Branch',
//         isOverride: !!existingPendingRequest,
//         breakChanges,
//       }).catch((emailError) => {
//         console.error('Failed to send auto-applied email:', emailError);
//       });
//     }
//     return {
//       success: true,
//       message: 'Shift times updated successfully',
//       warnings: validation.warnings,
//       data: {
//         shift: updatedShift,
//         breakDisputes,
//         shiftEditRequest,
//       },
//     };
//   }

//   public async createShiftEditRequestForEmployee(
//     updateData: ShiftTimeUpdateData,
//     profileId: string,
//     auditContext?: {
//       ipAddress?: string;
//       userAgent?: string;
//       requestId?: string;
//     },
//   ): Promise<ShiftEditResult> {
//     const startLogTime = Date.now();
//     const logPrefix = `[ShiftEditService][employeeRequest][${new Date().toISOString()}]`;

//     const {
//       shiftId,
//       startTime: newStartTime,
//       endTime: newEndTime,
//       breaks = [],
//       changeReason,
//     } = updateData;

//     if (!changeReason?.trim()) {
//       console.warn(`${logPrefix} ⚠️ Missing change reason`);

//       return {
//         success: false,
//         message: 'Change reason is required',
//         errors: ['Change reason is required'],
//         warnings: [],
//       };
//     }

//     const validation = await this.validateShiftTimeChanges(shiftId, updateData);

//     if (!validation.isValid) {
//       console.warn(`${logPrefix} ⚠️ Validation failed`, {
//         errors: validation.errors,
//         warnings: validation.warnings,
//       });

//       return {
//         success: false,
//         message: validation.errors[0] || 'Shift validation failed',
//         errors: validation.errors,
//         warnings: validation.warnings,
//       };
//     }

//     const parsedStartTime = this.parseDate(newStartTime)!;
//     const parsedEndTime = this.parseDate(newEndTime);

//     const parsedBreaks = breaks.map((breakUpdate) => ({
//       ...breakUpdate,
//       startBreakTime: this.parseDate(breakUpdate.startBreakTime),
//       endBreakTime: this.parseDate(breakUpdate.endBreakTime),
//     }));
//     const prisma = await getPrisma();
//     const existingShift = await prisma.actualShift.findUnique({
//       where: { id: shiftId },
//       include: {
//         actualBreaks: true,
//         profile: {
//           include: {
//             user: true,
//           },
//         },
//       },
//     });

//     if (!existingShift) {
//       console.error(`${logPrefix} ❌ Shift not found`, { shiftId });
//       throw new AppError('Shift not found', 404);
//     }
//     if (!existingShift.endTime) {
//       console.error(`${logPrefix} ❌ Shift not found`, { shiftId });
//       throw new AppError('Shift not found', 404);
//     }

//     const shiftEditRequest = await prisma.shiftEditRequest.create({
//       data: {
//         actualShiftId: shiftId,
//         initiatedByProfileId: profileId,
//         initiatedByType: 'EMPLOYEE',
//         originalShiftStartTime: existingShift.startTime,
//         originalShiftEndTime: existingShift.endTime,
//         disputedShiftStartTime: parsedStartTime,
//         disputedShiftEndTime: parsedEndTime,
//         reason: changeReason.trim(),
//         editStatus: 'PENDING',
//       },
//     });

//     const breakDisputes = [];

//     for (const breakUpdate of parsedBreaks) {
//       const existingBreak = existingShift.actualBreaks.find(
//         (breakItem) => breakItem.id === breakUpdate.breakId,
//       );

//       if (!existingBreak) {
//         console.error(`${logPrefix} ❌ Break not found`, {
//           breakId: breakUpdate.breakId,
//         });

//         throw new AppError(`Break with ID ${breakUpdate.breakId} not found`, 404);
//       }

//       const breakDispute = await prisma.shiftEditBreakDispute.create({
//         data: {
//           shiftEditId: shiftEditRequest.id,
//           breakId: breakUpdate.breakId,
//           editStatus: 'PENDING',
//           originalStart: existingBreak.startBreakTime,
//           originalEnd: existingBreak.endBreakTime,
//           disputedStart: breakUpdate.startBreakTime,
//           disputedEnd: breakUpdate.endBreakTime,
//         },
//       });

//       breakDisputes.push(breakDispute);
//     }

//     return {
//       success: true,
//       message: 'Shift edit request submitted successfully',
//       warnings: validation.warnings,
//       data: {
//         shiftEditRequest,
//         breakDisputes,
//       },
//     };
//   }

//   public async validateShiftTimeChanges(
//     shiftId: string,
//     updateData: Partial<ShiftTimeUpdateData>,
//   ): Promise<ValidationResult> {
//     const logPrefix = `[ShiftEditService][validateShiftTimeChanges][${new Date().toISOString()}]`;
//     const prisma = await getPrisma();
//     const result: ValidationResult = {
//       isValid: true,
//       errors: [],
//       warnings: [],
//     };

//     const existingShift = await prisma.actualShift.findUnique({
//       where: { id: shiftId },
//       include: { actualBreaks: true, payDate: true },
//     });

//     if (!existingShift) {
//       console.warn(`${logPrefix} ⚠️ Shift not found`, { shiftId });

//       return {
//         isValid: false,
//         errors: ['Shift not found'],
//         warnings: [],
//       };
//     }

//     const shiftStart = this.parseDate(updateData.startTime ?? existingShift.startTime);
//     const shiftEnd = this.parseDate(updateData.endTime ?? existingShift.endTime);

//     if (!shiftStart) {
//       result.errors.push('Shift start time is required');
//     }

//     if (!shiftEnd) {
//       result.errors.push('Shift end time is required');
//     }

//     if (!shiftStart || !shiftEnd) {
//       result.isValid = false;

//       console.warn(`${logPrefix} ⚠️ Missing shift dates`, result);
//       return result;
//     }

//     if (shiftEnd <= shiftStart) {
//       result.errors.push('Shift end time must be after shift start time');
//     }

//     const shiftDurationHours = (shiftEnd.getTime() - shiftStart.getTime()) / (1000 * 60 * 60);

//     if (shiftDurationHours > 24) {
//       result.errors.push('Shift duration cannot exceed 24 hours');
//     }

//     const candidateBreaks = this.buildCandidateBreaks(
//       existingShift.actualBreaks,
//       updateData.breaks ?? [],
//     );

//     // Shift must not overlap another shift for the same employee
//     const overlappingShift = await prisma.actualShift.findFirst({
//       where: {
//         id: {
//           not: shiftId,
//         },
//         employeeId: existingShift.employeeId,
//         isDeleted: false,
//         startTime: {
//           lt: shiftEnd,
//         },
//         OR: [
//           {
//             endTime: {
//               gt: shiftStart,
//             },
//           },
//           {
//             endTime: null,
//           },
//         ],
//       },
//       select: {
//         id: true,
//         startTime: true,
//         endTime: true,
//       },
//     });

//     if (overlappingShift) {
//       console.warn(`${logPrefix} ⚠️ Shift overlap detected`, {
//         currentShiftId: shiftId,
//         overlappingShiftId: overlappingShift.id,
//         newStart: shiftStart.toISOString(),
//         newEnd: shiftEnd.toISOString(),
//         overlapStart: overlappingShift.startTime.toISOString(),
//         overlapEnd: overlappingShift.endTime?.toISOString() ?? null,
//       });

//       result.errors.push(
//         `Shift times overlap with another shift from ${overlappingShift.startTime.toISOString()} to ${
//           overlappingShift.endTime?.toISOString() ?? 'still in progress'
//         }`,
//       );
//     }
//     for (const breakItem of candidateBreaks) {
//       if (!breakItem.start || !breakItem.end) {
//         result.errors.push(`Break ${breakItem.breakId} must have both start and end times`);
//         continue;
//       }

//       if (breakItem.end <= breakItem.start) {
//         result.errors.push(`Break ${breakItem.breakId} end time must be after start time`);
//       }

//       if (breakItem.start < shiftStart || breakItem.end > shiftEnd) {
//         result.errors.push(`Break ${breakItem.breakId} must fall within shift times`);
//       }
//     }

//     const sortedBreaks = candidateBreaks
//       .filter((breakItem) => breakItem.start && breakItem.end)
//       .sort((a, b) => a.start!.getTime() - b.start!.getTime());

//     for (let index = 1; index < sortedBreaks.length; index++) {
//       const previous = sortedBreaks[index - 1];
//       const current = sortedBreaks[index];

//       if (previous.end! > current.start!) {
//         result.errors.push(`Break ${previous.breakId} overlaps with break ${current.breakId}`);
//       }
//     }

//     if (existingShift.payDate) {
//       const payPeriodStart = this.parseDate(existingShift.payDate.startsOn);
//       const payPeriodEnd = this.parseDate(existingShift.payDate.endsOn);

//       if (payPeriodStart && shiftStart < payPeriodStart) {
//         result.errors.push('Shift start time must fall within the pay period');
//       }

//       if (payPeriodEnd && shiftEnd > payPeriodEnd) {
//         result.errors.push('Shift end time must fall within the pay period');
//       }
//     }
//     result.isValid = result.errors.length === 0;

//     return result;
//   }

//   private parseDate(value: Date | string | null | undefined): Date | null {
//     if (!value) return null;

//     const date = value instanceof Date ? value : new Date(value);

//     return Number.isNaN(date.getTime()) ? null : date;
//   }

//   private buildCandidateBreaks(
//     existingBreaks: Array<{
//       id: string;
//       startBreakTime: Date | null;
//       endBreakTime: Date | null;
//     }>,
//     requestedBreaks: BreakTimeUpdate[],
//   ): Array<{
//     breakId: string;
//     start: Date | null;
//     end: Date | null;
//   }> {
//     const requestedById = new Map(
//       requestedBreaks.map((breakUpdate) => [breakUpdate.breakId, breakUpdate]),
//     );

//     return existingBreaks.map((existingBreak) => {
//       const requested = requestedById.get(existingBreak.id);

//       return {
//         breakId: existingBreak.id,
//         start: this.parseDate(requested?.startBreakTime ?? existingBreak.startBreakTime),
//         end: this.parseDate(requested?.endBreakTime ?? existingBreak.endBreakTime),
//       };
//     });
//   }
// }

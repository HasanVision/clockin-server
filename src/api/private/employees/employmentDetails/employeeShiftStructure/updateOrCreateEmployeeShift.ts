// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getManagerId } from '../../../utils/manager';
// import { EmployeeDataUtil } from '../getData/getEmployeeData';
// import { safeParam } from '../../../../express-helpers';

// export const updateOrCreateEmployeeShift: RequestHandler = async (req, res) => {
//   const profileId = req.profileId;
//   // const employeeId = req.params["employeeId"];
//   const employeeId = safeParam(req.params['employeeId']);
//   const prisma = await getPrisma();
//   const payload = req.body;

//   if (!employeeId) {
//     res.status(400).json({ error: 'Employee ID is required' });
//     return;
//   }

//   try {
//     const {
//       shiftId: shiftTemplateId,
//       reason,
//       notes,
//       locationData,
//       scheduleTypeEnum,
//       effectiveDate,
//     } = payload;

//     const managerId = await getManagerId(profileId);

//     // Use interactive transaction for more complex logic
//     const result = await prisma.$transaction(async (tx) => {
//       const employee = await tx.employee.findUnique({
//         where: { id: employeeId, isActive: true },
//         select: { id: true, profileId: true },
//       });

//       if (!employee) {
//         throw new Error(`Employee with ID ${employeeId} not found or inactive`);
//       }

//       // Verify shift template exists
//       const shiftTemplate = await tx.shiftTemplate.findUnique({
//         where: { id: shiftTemplateId, isActive: true },
//         select: { id: true, shiftName: true },
//       });

//       if (!shiftTemplate) {
//         throw new Error(`Shift template with ID ${shiftTemplateId} not found or inactive`);
//       }

//       // Get and deactivate old template
//       const oldTemplate = await tx.employeeShiftTemplate.findFirst({
//         where: { employeeId, isActive: true, canceledOn: null },
//         select: { id: true },
//       });

//       if (oldTemplate) {
//         await tx.employeeShiftLocationSettings.updateMany({
//           where: {
//             employeeShiftTemplateId: oldTemplate.id,
//             isActive: true,
//           },
//           data: {
//             isActive: false,
//             updatedAt: new Date(),
//           },
//         });

//         // Deactivate template
//         await tx.employeeShiftTemplate.updateMany({
//           where: {
//             employeeId,
//             isActive: true,
//             canceledOn: null,
//           },
//           data: {
//             isActive: false,
//             updatedAt: new Date(),
//           },
//         });
//       }

//       // Create new template
//       const newEmployeeShift = await tx.employeeShiftTemplate.create({
//         data: {
//           employeeId,
//           shiftTemplateId,
//           effectiveDate: effectiveDate ? new Date(effectiveDate) : new Date(),
//           isActive: true,
//           scheduleTypeEnum: scheduleTypeEnum,
//         },
//       });

//       if (locationData?.length) {
//         // Validate location data
//         const validLocationData = locationData.filter(
//           (loc: any) => loc.weekDayId && loc.settingsLocationType,
//         );

//         if (validLocationData.length !== locationData.length) {
//           console.warn(
//             `⚠️ [Transaction] Filtered out ${
//               locationData.length - validLocationData.length
//             } invalid location entries`,
//           );
//         }

//         const locationsToCreate = validLocationData.map((location: any) => ({
//           employeeShiftTemplateId: newEmployeeShift.id,
//           weekDayId: location.weekDayId,
//           settingsLocationType: location.settingsLocationType,
//           isActive: true,
//         }));

//         if (locationsToCreate.length > 0) {
//           await tx.employeeShiftLocationSettings.createMany({
//             data: locationsToCreate,
//           });
//         }
//       }

//       // Create history record
//       const historyRecord = await tx.employeeShiftTemplateHistory.create({
//         data: {
//           employeeShiftTemplateId: newEmployeeShift.id,
//           reason: reason || null,
//           notes: notes || null,
//           managerId: managerId,
//         },
//       });

//       // Return the complete result
//       return {
//         success: true,
//         newTemplateId: newEmployeeShift.id,
//         oldTemplateId: oldTemplate?.id || null,
//         historyRecordId: historyRecord.id,
//         timestamp: new Date().toISOString(),
//       };
//     });

//     const employedShift = await EmployeeDataUtil.employeeShiftTemplate(employeeId, true);

//     res.json(employedShift);
//   } catch (error) {
//     console.error('🔥 [updateOrCreateEmployeeShift] Transaction failed:', error);

//     // Determine appropriate error response
//     const errorMessage = error instanceof Error ? error.message : String(error);
//     const isValidationError =
//       errorMessage.includes('not found') || errorMessage.includes('inactive');

//     res.status(isValidationError ? 400 : 500).json({
//       error: 'Failed to update or create employee shift',
//       details: errorMessage,
//     });
//   }
// };

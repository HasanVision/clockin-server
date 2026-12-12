// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { deleteUnusedPayDates, generatePayDates } from '../compensation/generatePayDates';
// import { getBranchManagerId } from '../../../utils/manager';
// import { updateEmploymentTypeSchema } from '../../../../../zod';
// import { safeParam } from '../../../../express-helpers';

// export const updateEmploymentType: RequestHandler = async (req, res) => {
//   const startTime = Date.now();
//   const employeeId = safeParam(req.params['employeeId']);
//   const profileId = req.profileId;
//   const timezone = req.timezone;
//   const prisma = await getPrisma();
//   if (!employeeId) {
//     res.status(400).json({
//       success: false,
//       message: 'BusemployeeIdiness ID is required',
//     });
//     return;
//   }
//   try {
//     const validationResult = updateEmploymentTypeSchema.safeParse(req.body);

//     if (!validationResult.success) {
//       console.warn('❌ [updateEmploymentType] Validation failed:', {
//         errors: validationResult.error.flatten(),
//         body: req.body,
//       });
//       return res.status(400).json({
//         error: 'Validation failed',
//         details: validationResult.error.flatten(),
//       });
//     }

//     const updateData = validationResult.data;

//     const employee = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       include: {
//         branch: true,
//         paySchedule: true,
//       },
//     });

//     if (!employee) {
//       console.warn(`❌ [updateEmploymentType] Employee not found: ${employeeId}`);
//       return res.status(404).json({
//         error: 'Employee not found or not accessible',
//       });
//     }

//     const existingEmploymentType = await prisma.employeeEmploymentType.findFirst({
//       where: { employeeId },
//     });

//     const isUpdate = !!existingEmploymentType;

//     const datesChanged = isUpdate
//       ? existingEmploymentType.startOn?.toISOString() !== updateData.startOn?.toISOString() ||
//         existingEmploymentType.endBy?.toISOString() !== updateData.endBy?.toISOString()
//       : true;

//     const managerId = await getBranchManagerId(employee.branchId, profileId);

//     const updatedEmployee = await prisma.$transaction(async (tx) => {
//       const transactionStartTime = Date.now();

//       const result = isUpdate
//         ? await tx.employeeEmploymentType.update({
//             where: { id: existingEmploymentType.id },
//             data: {
//               employmentType: updateData.employmentType,
//               startOn: updateData.startOn,
//               endBy: updateData.endBy,
//               updatedAt: new Date(),
//               isActive: true,
//             },
//           })
//         : await tx.employeeEmploymentType.create({
//             data: {
//               employeeId,
//               employmentType: updateData.employmentType,
//               startOn: updateData.startOn,
//               endBy: updateData.endBy,
//               isActive: true,
//             },
//           });

//       return result;
//     });

//     // Regenerate pay dates if dates changed
//     if (datesChanged) {
//       try {
//         await deleteUnusedPayDates(employeeId);

//         if (!updateData.endBy || new Date(updateData.endBy) > new Date()) {
//           const currentPayData = await prisma.employeePayData.findFirst({
//             where: {
//               employeeId,
//               status: 'CURRENT',
//             },
//           });

//           const branchWeekends = await prisma.branchWeekend.findMany({
//             where: { branchId: employee.branchId },
//             select: {
//               isWeekend: true,
//               weekDay: {
//                 select: {
//                   id: true,
//                   name: true,
//                 },
//               },
//             },
//           });

//           if (currentPayData && employee.paySchedule) {
//             await generatePayDates(
//               employeeId,
//               employee.paySchedule,
//               currentPayData.id,
//               branchWeekends,
//               currentPayData.wageSystem,
//               employee.branchId,
//             );
//           } else {
//             console.warn('⚠️ [updateEmploymentType] Cannot regenerate pay dates - missing data:', {
//               hasCurrentPayData: !!currentPayData,
//               hasPaySchedule: !!employee.paySchedule,
//             });
//           }
//         }
//       } catch (payDateError) {
//         console.error('❌ [updateEmploymentType] Error during pay date regeneration:', {
//           error: payDateError,
//         });
//         // Don't throw the error, just log it - the main operation succeeded
//       }
//     }

//     const response = {
//       updatedEmployee,
//     };

//     return res.status(200).json(response);
//   } catch (error) {
//     const totalDuration = Date.now() - startTime;

//     console.error('❌ [updateEmploymentType] Unexpected error:', {
//       error: error,

//       employeeId,
//       profileId,
//       duration: totalDuration,
//       timestamp: new Date().toISOString(),
//     });

//     return res.status(500).json({
//       error: 'Internal server error',
//       details: process.env['NODE_ENV'] === 'development',
//     });
//   }
// };

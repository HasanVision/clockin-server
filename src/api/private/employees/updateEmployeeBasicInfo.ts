// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { UpdateEmployeeSchema } from '../../../zod';
// import { safeParam } from '../../express-helpers';

// export const updateEmployeeBasicInfo: RequestHandler = async (req, res) => {
//   const employeeId = safeParam(req.params['employeeId']);
//   const prisma = await getPrisma();
//   try {
//     // 1. Validate input data
//     const validationResult = UpdateEmployeeSchema.safeParse(req.body.formData);

//     if (!validationResult.success) {
//       return res.status(400).json({
//         error: 'Validation failed',
//         details: validationResult.error.flatten(),
//       });
//     }

//     const updateData = validationResult.data;

//     // 2. Verify employee exists and belongs to user's organization
//     const employee = await prisma.employee.findFirst({
//       where: {
//         id: employeeId,
//       },
//     });

//     if (!employee) {
//       return res.status(404).json({
//         error: 'Employee not found or not accessible',
//       });
//     }

//     // 3. Check for duplicate employment number
//     if (updateData.employmentNo !== employee.employmentNo) {
//       const duplicate = await prisma.employee.findFirst({
//         where: {
//           employmentNo: updateData.employmentNo,
//           branchId: employee.branchId,
//           NOT: { id: employeeId },
//         },
//       });

//       if (duplicate) {
//         return res.status(409).json({
//           error: 'Employment number already exists in this organization',
//         });
//       }
//     }

//     // 4. Update employee record
//     const updatedEmployee = await prisma.employee.update({
//       where: { id: employeeId },
//       data: {
//         employmentNo: updateData.employmentNo,
//         position: updateData.position,
//         department: updateData.department,
//         jobTitle: updateData.jobTitle,
//         workEmail: updateData.workEmail,
//         workPhone: updateData.workPhone,
//         extension: updateData.extension,

//         updatedAt: new Date(),
//       },
//       include: {
//         profile: { select: { profileName: true, profileStatus: true } },
//         branch: { select: { name: true } },
//       },
//     });

//     const response = {
//       message: 'Employee updated successfully',
//       employee: {
//         id: updatedEmployee.id,
//         profile: {
//           profileName: updatedEmployee.profile.profileName,
//         },
//         branch: { name: updatedEmployee.branch.name },
//         status: updatedEmployee.profile.profileStatus,
//         profileName: updatedEmployee.profile.profileName,
//         employmentNo: updatedEmployee.employmentNo,
//         position: updatedEmployee.position,
//         department: updatedEmployee.department,
//         jobTitle: updatedEmployee.jobTitle,

//         workEmail: updatedEmployee.workEmail,
//         workPhone: updatedEmployee.workPhone,
//         extension: updatedEmployee.extension,
//       },
//     };

//     return res.status(200).json(response);
//   } catch (error) {
//     console.error('Employee update error:', error);
//     return res.status(500).json({
//       error: 'Internal server error',
//       details: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };

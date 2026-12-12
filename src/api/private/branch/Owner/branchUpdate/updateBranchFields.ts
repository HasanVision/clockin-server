// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// export const updateBranchBasic: RequestHandler = async (req, res) => {
//   const requestTime = new Date().toISOString();
//   // const branchId = req.params['branchId'];
//   const branchId = safeParam(req.params['branchId']);

//   const { data } = req.body; // Your frontend sends { data: { updates } }
//   const prisma = await getPrisma();
//   // Extract the updates from the nested structure
//   const updates = data?.updates || req.body;

//   const allowedFields = [
//     'name',
//     'code',
//     'description',
//     'phone',
//     'email',
//     'website',
//     'registrationNumber',
//     'status',
//   ];

//   try {
//     // Filter only allowed fields
//     const filteredUpdates: any = {};
//     for (const field of allowedFields) {
//       if (updates[field] !== undefined) {
//         filteredUpdates[field] = updates[field];
//       }
//     }

//     // Update the branch
//     const result = await prisma.branch.update({
//       where: { id: branchId },
//       data: filteredUpdates,
//     });

//     // Return the updated branch
//     return res.json(result);
//   } catch (error) {
//     console.error(`[${requestTime}] Failed to update branch ${branchId}. Error:`, error);

//     return res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

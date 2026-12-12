// import { Request, Response, NextFunction } from 'express';
// import { verifyBranchOwnership } from '../utils/verifyBranchOwnership';
// import { safeParam } from '../../../express-helpers';

// export async function requireBranchOwnership(req: Request, res: Response, next: NextFunction) {
//   const userId = req.auth?.userId;
//   const branchId = safeParam(req.params['branchId']);

//   if (!userId || !branchId) {
//     res.status(400).json({ success: false, error: 'Missing userId or branchId' });
//     return;
//   }

//   if (!branchId) {
//     res.status(401).json({
//       success: false,
//       message: 'branchId not authenticated',
//     });
//     return;
//   }
//   const ownership = await verifyBranchOwnership(userId, branchId);
//   if (!ownership.success) {
//     res.status(403).json(ownership);
//     return;
//   }

//   next();
// }

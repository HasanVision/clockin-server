// import { Request, Response } from 'express';
// import { getEmployeePayCycleData } from '../../../employees/hours/payCylce';
// import { safeParam } from '../../../../express-helpers';

// export const CalendarPayCycle = async (req: Request, res: Response): Promise<void> => {
//   const profileId = req.profileId;
//   // const { selectedPayDateId } = req.params;
//   const selectedPayDateId = safeParam(req.params['selectedPayDateId']);

//   const timezone = req.timezone;
//   const identifier = { profileId };

//   if (!selectedPayDateId) {
//     res.status(401).json({
//       success: false,
//       message: 'selectedPayDateId not authenticated',
//     });
//     return;
//   }

//   try {
//     const result = await getEmployeePayCycleData(identifier, selectedPayDateId);

//     res.status(200).json({
//       success: true,
//       message: 'Actual Shifts PayDates retrieved successfully',
//       data: result,
//     });
//   } catch (error) {
//     console.error('[CalendarPayCycle] Error caught:', {
//       message: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//       error,
//     });
//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       details: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

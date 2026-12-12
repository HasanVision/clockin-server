// import { RequestHandler } from 'express';
// import { ShiftDataService } from './services/shift-data.service';
// import { Locale } from '../components/notifications/getProcessor/shift-attendance.generator';

// const getParamAsString = (param: string | string[] | undefined): string | undefined => {
//   if (!param) return undefined;
//   return Array.isArray(param) ? param[0] : param;
// };

// export const getShiftDetailsById: RequestHandler = async (req, res) => {
//   try {
//     const shiftId = getParamAsString(req.params['shiftId']);
//     if (!shiftId) {
//       res.status(400).json({
//         success: false,
//         error: 'Shift ID is required',
//       });
//       return;
//     }
//     // Reuse the same service
//     const shiftData = await ShiftDataService.getShiftData(shiftId, {
//       includeValidation: true,
//       includeStatistics: true,
//       includeEmployeeNames: true,
//       locale: req.locale as Locale,
//     });

//     res.json({
//       success: true,
//       data: shiftData,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, error: 'Failed to fetch shift data' });
//   }
// };

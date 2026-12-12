// import { Router } from 'express';
// import startShift from './startShift';
// import endShift from './endShift';
// import getCurrentShift from './getCurrentShift';

// import startBreak from './breakTracker/startBreak';
// import endCurrentBreak from './breakTracker/endBreak';

// import getAttendanceActionForToday from './attendence/getAttendanceActionForToday';
// import createAttendenceAction from './attendence/create-attendence-actions';
// import { ShiftEditController } from '../calendar/shift-edit.controller';
// import { branchWeekendByProfileId } from '../calendar/profile-employee-data/branchWeekendByProfileId';
// import { getStatistics } from '../calendar/profile-employee-data/shiftStatistics';
// import { CalendarPayCycle } from '../calendar/profile-employee-data/payCylce';
// import { PdfController } from '../calendar/profile-employee-data/download/payCycle.controller';
// import { CalendarController } from '../calendar/profile-employee-data/calendarUtils/calendarController';

// const TrackerRoutes = Router();
// const shiftEditController = new ShiftEditController();

// TrackerRoutes.post('/start', startShift);
// TrackerRoutes.get('/current-shift', getCurrentShift);
// TrackerRoutes.get('/current-profile-branch-weekend', branchWeekendByProfileId);
// TrackerRoutes.post('/end-shift', endShift);

// TrackerRoutes.get('/if-employee-shift-structure', CalendarController.getCalendarData);
// TrackerRoutes.get('/get-statistics', getStatistics);
// TrackerRoutes.get(
//   '/load-profile-employee-pay-dates-shift-date/:selectedPayDateId',
//   CalendarPayCycle
// );
// TrackerRoutes.get('/paycycle/:selectedPayDateId/pdf', PdfController.downloadPayrollPdf);
// TrackerRoutes.post('/start-break/:shiftId', startBreak);
// TrackerRoutes.post('/report', createAttendenceAction);

// TrackerRoutes.get('/get-report', getAttendanceActionForToday);
// TrackerRoutes.patch('/end-break/:breakId/end', endCurrentBreak);

// TrackerRoutes.put('/:shiftId/times', shiftEditController.updateShiftTimes);

// export default TrackerRoutes;

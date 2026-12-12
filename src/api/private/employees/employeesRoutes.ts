// import { Router } from 'express';

// import { fetchEmployeesList } from './fetchEmployeesList';
// import { updateEmployeeBasicInfo } from './updateEmployeeBasicInfo';
// import { updateCycle } from './employmentDetails/compensation/updateCycle';
// import { updatePayDate } from './employmentDetails/compensation/updatePayDate';
// import { updateOrCreateEmployeeShift } from './employmentDetails/employeeShiftStructure/updateOrCreateEmployeeShift';
// import { updateEmploymentType } from './employmentDetails/employemntType/updateEmploymentType';
// import { getEmploymentStatuses } from './employmentDetails/employmentStatus/getEmploymentStatuses';
// import { updateEmploymentStatus } from './employmentDetails/employmentStatus/updateEmploymentStatus';

// import EmployeeController from './employmentDetails/getData/controller/getEmployeeDataController';
// import bulkInviteEmployees from './bulkInvite/bulk-invite';
// import { employeePayCylce } from './hours/payCylce';
// import { getCurrencies } from './currency/getAllCurrencies';
// import { shiftEditRejectController } from './hours/accept-reject-shift-edit-request/rejectShiftEditRequest';
// import { shiftEditApproveController } from './hours/accept-reject-shift-edit-request/Controller';
// import { ActualShiftManagerController } from './hours/force-end-shift-for-employee';
// import { PayrollExportController } from './hours/csv/payroll-export.controller';
// import { saveCurrencyPreference } from './currency/save-business-currency';

// const EmployeesRoutes = Router();

// EmployeesRoutes.post('/bulk-invite/:businessId', bulkInviteEmployees);
// EmployeesRoutes.post('/force-end-shift', ActualShiftManagerController.forceEndShift);

// EmployeesRoutes.get('/fetch-employees-list', fetchEmployeesList);
// EmployeesRoutes.get(
//   '/get-employee-pay-cycle/:employeeId/:selectedPayDateId',
//   employeePayCylce
// );

// EmployeesRoutes.patch('/update-compensation-cycle/:employeeId', updateCycle);
// EmployeesRoutes.patch(
//   '/update-basic-info/:employeeId',
//   updateEmployeeBasicInfo
// );

// EmployeesRoutes.patch(
//   '/update-employment-type/:employeeId',
//   updateEmploymentType
// );

// EmployeesRoutes.patch(
//   '/link-employee-with-shift/:employeeId',
//   updateOrCreateEmployeeShift
// );

// EmployeesRoutes.patch('/update-draft-pay-date/:payDateId', updatePayDate);

// EmployeesRoutes.get('/get-employement-statuses', getEmploymentStatuses);

// EmployeesRoutes.patch(
//   '/update-employment-status/:employeeId',
//   updateEmploymentStatus
// );


// EmployeesRoutes.get('/get-all-currensies', getCurrencies);
// EmployeesRoutes.put('/save-currency-preference', saveCurrencyPreference);

// EmployeesRoutes.get(
//   '/get-employee-data/:employeeId',
//   EmployeeController.getEmployeeData
// );

// EmployeesRoutes.patch(
//   '/shift-edit-requests/:editRequestId/approve',
//   shiftEditApproveController.approveShiftEditRequest
// );


// EmployeesRoutes.patch(
//   '/shift-edit-requests/:editRequestId/reject',
//   shiftEditRejectController.rejectShiftEditRequest
// );


// EmployeesRoutes.get(
//   '/:employeeId/paydate/:selectedPayDateId/excel',
//   PayrollExportController.exportToExcel
// );


// export default EmployeesRoutes;

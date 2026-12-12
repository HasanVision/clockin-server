// import { Router } from 'express';
// import { getBranchDetailsById } from './get-branch-details-byId';

// import { createBranch } from './Owner/createBranch/create-branch';
// import { updateBranchBasic } from './Owner/branchUpdate/updateBranchFields';
// import { requireBranchOwnership } from './middleware/requireBranchOwnership';
// import { fetchBranchesList } from './Manager/fetchBranchesList';
// import { updateLogo } from './Owner/logo/updateLogo';
// import { generateLogoPresignedUrl } from './Owner/logo/generateLogoPresignedUrl';
// import { getBusinessTypes } from './Owner/businessType/getBusinessTypes';
// import { postBusinessType } from './Owner/businessType/postSelectedBusinessType';
// import { getBusinessBusinessType } from './Owner/businessType/getBusinessBusinessType';
// import { getPaySchedule } from './Manager/getPaySchedule';
// import { updatePaySchedule } from './Manager/updatePaySchedule';
// import { updateBranchAddress } from './Manager/address/updateBranchAddress';
// import { removeManager } from './Owner/branch-employees/remove-manager';
// import { assignManager } from './Owner/branch-employees/assigne-manager';
// import {
//   getBranchOverTime,
//   updateOvertimeRule,
// } from './Manager/getBranchOverTime';
// import { updateHolidate } from './Manager/holiday/updateHolidate';
// import { getBranchWeekend } from './Manager/weekend/getBranchWeekend';
// import { updateWeekend } from './Manager/weekend/updateWeekend';
// import BranchController from './Manager/getBranchData/getBranchDataController';
// import { getAllCountries } from './Manager/address/country/countryController';

// const BranchRoutes = Router();

// BranchRoutes.get('/fetch-branches-list', fetchBranchesList);
// BranchRoutes.get('/:branchId', getBranchDetailsById);
// BranchRoutes.get('/get-branch-pay-schedule/:branchId', getPaySchedule);
// BranchRoutes.get('/get-branch-over-time/:branchId', getBranchOverTime);
// BranchRoutes.get('/get-branch-weekend/:branchId', getBranchWeekend);
// BranchRoutes.patch('/update-holiday/:branchId', updateHolidate);
// BranchRoutes.patch(
//   '/update-overtime-rule/:branchId/:ruleId',
//   updateOvertimeRule
// );
// BranchRoutes.patch('/update-branch-weekend/:branchId', updateWeekend);
// BranchRoutes.get('/business-types/:businessId', getBusinessTypes);

// BranchRoutes.get(
//   '/business-business-type/:businessId',
//   getBusinessBusinessType
// );
// BranchRoutes.post('/post-business-type/:businessId', postBusinessType);
// BranchRoutes.post('/create-new-branch/:businessId', createBranch);
// BranchRoutes.patch(
//   '/update-branch-fields/:branchId',
//   requireBranchOwnership,
//   updateBranchBasic
// );

// BranchRoutes.patch('/post-branch-address/:branchId', updateBranchAddress);
// BranchRoutes.patch('/remove-manager/:managerId', removeManager);
// BranchRoutes.patch('/assgin-manager/:profileId', assignManager);

// BranchRoutes.patch('/update-logo/:businessId', updateLogo);
// BranchRoutes.patch('/update-pay-schedule/:scheduleId', updatePaySchedule);

// BranchRoutes.put(
//   '/generate-presigned-url-logo-img/:businessId',
//   generateLogoPresignedUrl
// );

// BranchRoutes.get('/get-all-countries', getAllCountries);

// BranchRoutes.get(
//   '/get-branch-data/:branchId',
//   BranchController.getBranchData
// );

// export default BranchRoutes;

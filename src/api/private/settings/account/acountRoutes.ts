// import { Router } from 'express';
// import { updateOwnerName } from './update/updateName';
// import { UpdatePrimaryEmailApi } from './update/updatePrimaryEmail';
// import { UpdateRecoveryEmailApi } from './update/updateSecondaryEmail';
// import { verifyRecoveryEmailToken } from './update/verifySecondaryEmailToken';
// import { verifyPrimaryEmailUpdateToken } from './update/verifyPrimaryEmailUpdateToken';
// import { updatePassword } from './update/updatePassword';
// import { SetAsPrimaryEmail } from './update/setAsPrimary';
// import GetAccountController from './getController/getAccountController';

// const AccountRoutes = Router();

// AccountRoutes.get(
//   '/user-settings/:businessId',
//   GetAccountController.getSettingsData
// );

// AccountRoutes.post('/update-name', updateOwnerName);
// AccountRoutes.post('/update-primary-email', UpdatePrimaryEmailApi);
// AccountRoutes.post('/update-recovery-email', UpdateRecoveryEmailApi);
// AccountRoutes.post(
//   '/verify-otp-recovery-email-update',
//   verifyRecoveryEmailToken
// );
// AccountRoutes.post(
//   '/verify-otp-primary-email-update',
//   verifyPrimaryEmailUpdateToken
// );
// AccountRoutes.post('/update-password', updatePassword);
// AccountRoutes.post('/set-as-primary', SetAsPrimaryEmail);

// export default AccountRoutes;

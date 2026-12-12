// import { Router } from 'express';
// import BillingController from './getBillingData';
// import { savePaymentMethod } from './savePaymentMethod';
// import { getPaymentMethods } from './getBranchPaymentMethods';
// import {
//   getBranchEmployeeCount,
//   getBusinessEmployeeCount,
//   getBusinessEmployeeBreakdownHandler,
//   checkBillingEligibilityHandler,
// } from './employeeCountController';
// import { setupBranchBillingHandler } from './invoice/invoiceService';
// import { retryInvoicePaymentHandler } from './invoice/retry-payment';
// import { handleStripeWebhook } from './invoice/webhooks.controller';
// import { updateBranchBillingAddress } from './billingAddress/updateBranchBillingAddress';

// const BillingRoutes = Router();

// BillingRoutes.post('/webhooks/stripe', handleStripeWebhook);
// BillingRoutes.get(
//   '/branch/:branchId/billing-history',
//   BillingController.getBranchInvioce
// );
// BillingRoutes.get('/get-branch-paymentMethods/:branchId', getPaymentMethods);
// BillingRoutes.patch('/post-branch-billing-address/:branchId', updateBranchBillingAddress);
// BillingRoutes.post('/save-payment-method', savePaymentMethod);
// BillingRoutes.post('/setup/:branchId', setupBranchBillingHandler);

// BillingRoutes.get('/branch/:branchId/employee-count', getBranchEmployeeCount);
// BillingRoutes.get(
//   '/business/:businessId/employee-count',
//   getBusinessEmployeeCount
// );
// BillingRoutes.get(
//   '/business/:businessId/employee-breakdown',
//   getBusinessEmployeeBreakdownHandler
// );
// BillingRoutes.get(
//   '/billing-eligibility/:businessId/:branchId',
//   checkBillingEligibilityHandler
// );

// BillingRoutes.post(
//   '/retry-invoice/:branchId/:invoiceId',
//   retryInvoicePaymentHandler
// );

// export default BillingRoutes;

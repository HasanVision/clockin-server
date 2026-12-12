// import { getPrisma } from 'src/db/prisma.service';

// export class BillingUtil {
//   static async getBranchInvoices(branchId: string) {
//     try {
//       const prisma = await getPrisma();
//       if (!branchId) {
//         console.warn('⚠️ [BillingUtil.getBranchInvoices] Missing branchId');
//         throw new Error('branchId is required');
//       }

//       const branchInvoice = await prisma.businessSubscription.findFirst({
//         where: { branchId },
//         include: { invoices: true, payments: true },
//       });

//       if (!branchInvoice) {
//         return null;
//       }

//       return branchInvoice;
//     } catch (error: any) {
//       console.error('❌ [BillingUtil.getBranchInvoices] Error fetching invoices:', {
//         branchId,
//         error: error.message,
//         stack: error.stack,
//       });

//       throw new Error(`Failed to fetch branch invoices: ${error.message}`);
//     }
//   }

//   static async getBranchAddress(branchId: string) {
//     try {
//       const prisma = await getPrisma();
//       if (!branchId) {
//         console.warn('⚠️ [BillingUtil.branchAddress] Missing branchId');
//         throw new Error('branchId is required');
//       }

//       const branchAddress = await prisma.branchAddress.findFirst({
//         where: { branchId, isActive: true },
//       });

//       if (!branchAddress) {
//         return null;
//       }

//       return branchAddress;
//     } catch (error: any) {
//       console.error('❌ [BillingUtil.branchAddress] Error fetching branchAddress:', {
//         branchId,
//         error: error.message,
//         stack: error.stack,
//       });

//       throw new Error(`Failed to fetch branch branchAddress: ${error.message}`);
//     }
//   }

//   static async getBranchBillingAddress(branchId: string) {
//     try {
//       const prisma = await getPrisma();
//       if (!branchId) {
//         console.warn('⚠️ [BillingUtil.branchBillingAddress] Missing branchId');
//         throw new Error('branchId is required');
//       }

//       const branchBillingAddress = await prisma.billingAddress.findFirst({
//         where: { branchId, isActive: true },
//       });

//       if (!branchBillingAddress) {
//         return null;
//       }

//       return branchBillingAddress;
//     } catch (error: any) {
//       console.error('❌ [BillingUtil.branchBillingAddress] Error fetching branchBillingAddress:', {
//         branchId,
//         error: error.message,
//         stack: error.stack,
//       });

//       throw new Error(`Failed to fetch branch branchAddress: ${error.message}`);
//     }
//   }
// }

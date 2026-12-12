// import { getPrisma } from 'src/db/prisma.service';

// export class AccountsUtil {
//   static async userInfo(userId: string) {
//     const prisma = await getPrisma();
//     try {
//       const userInfo = await prisma.user.findUnique({
//         where: { id: userId },
//         select: {
//           firstName: true,
//           lastName: true,
//         },
//       });

//       const userEmails = await prisma.userEmail.findMany({
//         where: { userId },
//       });

//       const response = {
//         firstName: userInfo?.firstName,
//         lastName: userInfo?.lastName,
//         emails: userEmails,
//       };
//       return response;
//     } catch (error: any) {
//       console.error('❌ Error in userInfo:', error);
//       throw new Error(`Failed to fetch userInfo: ${error.message}`);
//     }
//   }

//   static async BusinessInfo(userId: string, businessId: string) {
//     try {
//       const prisma = await getPrisma();
//       const businessInfo = await prisma.business.findUnique({
//         where: { id: businessId },
//         select: {
//           businessName: true,
//           registrationNo: true,
//           businessDescription: true,
//           dateOfRegistration: true,
//           isActive: true,
//           isSelfEmployed: true,
//           createdAt: true,
//           businessLogo: { where: { isActive: true }, select: { url: true } },
//         },
//       });
//       return businessInfo;
//     } catch (error: any) {
//       console.error('❌ Error in businessInfo:', error);
//       throw new Error(`Failed to fetch businessInfo: ${error.message}`);
//     }
//   }
// }

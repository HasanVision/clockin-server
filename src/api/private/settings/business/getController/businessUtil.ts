// import { getPrisma } from 'src/db/prisma.service';

// export class BusinesssUtil {
//   static async industries() {
//     try {
//       const prisma = await getPrisma();
//       const industriesList = await prisma.industry.findMany({
//         select: {
//           id: true,
//           name: true,
//         },
//       });
//       return industriesList;
//     } catch (error: any) {
//       console.error('❌ Error in industriesList:', error);
//       throw new Error(`Failed to fetch industriesList: ${error.message}`);
//     }
//   }

//   static async businessMainInfo(userId: string) {
//     const prisma = await getPrisma();
//     try {
//       const userBusiness = await prisma.business.findFirst({
//         where: { userId, isSelfEmployed: false },
//         select: {
//           businessName: true,
//           registrationNo: true,
//           dateOfRegistration: true,
//           businessDescription: true,
//         },
//       });
//       return userBusiness;
//     } catch (error: any) {
//       console.error('❌ Error in industriesList:', error);
//       throw new Error(`Failed to fetch industriesList: ${error.message}`);
//     }
//   }
// }

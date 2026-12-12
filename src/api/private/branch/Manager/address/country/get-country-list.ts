// import { getPrisma } from 'src/db/prisma.service';

// export class CountryUtil {
//   static async getCountyList() {
//     const prisma = await getPrisma();
//     try {
//       const countryList = await prisma.country.findMany({
//         include: { currency: true },
//       });

//       return countryList;
//     } catch (error: any) {
//       console.error('❌ Error fetching countryList:', error);
//       throw new Error(`Failed to fetch countryList: ${error.message}`);
//     }
//   }
// }

import { db } from '../../../../../../prisma/db'; // ✅ direct db import, no getPrisma

export class CountryUtil {
  static async getCountyList() {
    try {
      // ✅ Prisma 8: PascalCase model, fluent .include(), terminal .all()
      // ✅ Relation name fixed: 'currency' → 'currencyConfig' (per contract.prisma)
      const countryList = await db.orm.public.Country
        .include('currencyConfig', (c) => c)
        .all();

      return countryList;
    } catch (error: any) {
      console.error('❌ Error fetching countryList:', error);
      throw new Error(`Failed to fetch countryList: ${error.message}`);
    }
  }
}
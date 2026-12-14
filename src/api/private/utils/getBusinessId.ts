import { db } from '../../../prisma/db.js'; // ⚠️ adjust ../ depth to match actual location

export const getBusinessId = async (userId: string) => {
  // ✅ Prisma 8: PascalCase model, .whereUnique() for PK, .include() for relation
  // ✅ Relation is `businesses` (plural) — matches your User model
  const user = await db.orm.public.User
    .whereUnique({ id: userId })
    .include('businesses', (b) => b.select('id'))
    .first();

  if (!user || !user.businesses || user.businesses.length === 0) {
    return null;
  }

  // ✅ `!` required by noUncheckedIndexedAccess (length check already guarantees it)
  const businessId = user.businesses[0]!.id;

  return businessId;
};

export const getBusinessNameByBranchId = async (branchId: string): Promise<string | null> => {
  // ✅ Branch.business is the singular FK relation
  const buisnessName = await db.orm.public.Branch
    .whereUnique({ id: branchId })
    .include('business', (b) => b.select('businessName'))
    .first();

  // ✅ Extra `?.` on `business` — safe if the FK is nullable in the schema
  if (!buisnessName?.business?.businessName) {
    console.warn('⚠️ No business Name found for selected Branch');
    return null;
  }

  return buisnessName.business.businessName;
};

export const getBranchNameByBranchId = async (branchId: string): Promise<string | null> => {
  // ✅ Plain scalar selection — no relation needed
  const branchName = await db.orm.public.Branch
    .whereUnique({ id: branchId })
    .select('name')
    .first();

  if (!branchName) {
    console.warn('⚠️ No business Name found for selected Branch');
    return null;
  }

  return branchName.name;
};
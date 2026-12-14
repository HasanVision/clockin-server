import type { RequestHandler, Request, Response } from 'express';

import { createPaySchedulesForBranch } from '../../../employees/utils/createPaySchedulesForBranch';
import { createDefaultWeekend } from '../../Manager/weekend/createDefaultWeekend';
import { Decimal } from '@prisma/client/runtime/client';
import { safeParam } from '../../../../express-helpers';
import { db } from '../../../../../prisma/db'; 
export const createBranch: RequestHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const profileId = req.profileId;
    const businessId = safeParam(req.params['businessId']);
    const { name, code, description } = req.body;
  
    if (!name?.trim()) {
      res.status(400).json({ message: 'Branch name is required.' });
      return;
    }

       if (!businessId) {
      res.status(400).json({ message: 'businessId  is required.' });
      return;
    }
const business = await db.orm.public.Business
  .whereUnique({ id: businessId })
  .where({ userId })
  .include('branches', (b) =>
    b.include('stripeCustomer', (s) => s),
  )
  .first();
    if (!business) {
      res.status(404).json({ message: 'Business not found for this profile.' });
      return;
    }

    const newBranch = await prisma.branch.create({
      data: {
        name,
        branchCode: code || null,
        description: description || null,
        businessId: business.id,
        isPrimary: false,
      },
    });

   const overtime = await db.orm.public.OvertimeRule.create({
  updatedAt: new Date(),   // ⚠️ required by Prisma 8 — remove if schema has @default(now())
  branchId: newBranch.id,
});
    await createPaySchedulesForBranch(newBranch.id);
    await createDefaultWeekend(newBranch.id);

const branchManager = await db.orm.public.BranchManager.create({
  updatedAt: new Date(),   // ⚠️ required by Prisma 8 — remove if schema has @default(now())
  branchId: newBranch.id,
  profileId,
  assignedAt: new Date(),
  isOwner: true,
  managerStatus: 'ACTIVE',
  isSelfEmployed: false,
});

    // await createDefaultShift(newBranch.id, timezone);

    const responseData = {
      message: 'Branch created successfully.',
      data: {
        ...newBranch,
        manager: branchManager,
        overtime,
      },
    };

    const freeSubscription = await createFreeSubscription(newBranch.id);

    res.status(201).json(responseData);
  } catch (error) {
    console.error('❌ Error creating branch:', error);
    res.status(500).json({ message: 'Failed to create branch.', error });
  }
};

export async function countActiveEmployeesInBranch(branchId: string): Promise<number> {
  try {
    const { total } = await db.orm.public.Employee
      .where({
        branchId,
        isActive: true,
      })
      .aggregate((aggregate) => ({
        total: aggregate.count(),
      }));

    return total;
  } catch (error) {
    console.error(`❌ Error counting employees for branch ${branchId}:`, error);
    throw new Error('Failed to count branch employees');
  }
}

import { or } from '@prisma/orm-postgres/orm-client';

export async function getBillableEmployeeCount(branchId: string): Promise<number> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { total } = await db.orm.public.Employee
    .where({
      branchId,
      isActive: true,
    })
    .where((e) => or(e.createdAt.lte(thirtyDaysAgo)))
    .aggregate((aggregate) => ({
      total: aggregate.count(),
    }));

  return total;
}

export async function brancSubscriptionPlanDetails(branchId: string) {
  try {
    // ✅ Prisma 8: nested include → chained .include() callbacks
    const subscription = await db.orm.public.BusinessSubscription
      .whereUnique({ branchId })
      .include('plan', (p) =>
        p.include('countryPrices', (cp) => cp),
      )
      .first();

    if (!subscription) {
      return null;
    }

    const plan = subscription.plan;

    return {
      subscriptionId: subscription.id,
      planId: plan.id,
      planName: plan.name,
      description: plan.description,

      includedEmployees: plan.includedEmployees,
      trialPeriodDays: plan.trialPeriodDays, // Default to 14 days if not set
      maxBranches: plan.maxBranches,
      maxStorage: plan.maxStorage,
      features: plan.features,
      trialEndsAt: subscription.trialEndsAt,
      isActive: subscription.isActive,
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,

      extraEmployeesCount: subscription.extraEmployeesCount,
      extraEmployeeTotalFee: subscription.extraEmployeeTotalFee,
      totalAmount: subscription.totalAmount,
      billingCycle: subscription.billingCycle,

      countryPrices: plan.countryPrices,
    };
  } catch (error) {
    console.error('❌ [brancSubscriptionPlanDetails] Error:', error);
    throw new Error('Failed to get branch subscription plan details');
  }
}

export async function createFreeSubscription(branchId: string) {
  // Get the Starter plan
  const prisma = await getPrisma();
  const plan = await prisma.subscriptionPlan.findFirst({
    where: { name: 'Starter', isActive: true },
  });

  if (!plan) {
    throw new Error('Starter plan not found');
  }

  const now = new Date();

  const currentPeriodEnd = new Date(now);
  currentPeriodEnd.setMonth(currentPeriodEnd.getMonth() + 2);

  const trialEndsAt = new Date(now);
  trialEndsAt.setDate(trialEndsAt.getDate() + (plan.trialPeriodDays || 30));

  const freeSubscription = await prisma.businessSubscription.create({
    data: {
      branchId: branchId,
      planId: plan.id,

      isActive: true,
      currentPeriodStart: now,
      currentPeriodEnd: currentPeriodEnd,
      trialEndsAt: trialEndsAt,

      extraEmployeesCount: 0,

      nextBillingDate: currentPeriodEnd,
      extraEmployeeTotalFee: new Decimal(0),
      totalAmount: new Decimal(0),
      billingCycle: 'MONTHLY',
      autoRenew: true,
      lastPaymentStatus: 'FREE',
    },
    include: {
      plan: true,
    },
  });

  return freeSubscription;
}

export async function renewExpiredSubscription(branchId: string) {
  try {
    const prisma = await getPrisma();
    const subscription = await prisma.businessSubscription.findUnique({
      where: { branchId },
      include: { plan: true },
    });

    if (!subscription) {
      throw new Error('Subscription not found');
    }

    const now = new Date();

    // Check if subscription has ended and should be renewed
    if (subscription.currentPeriodEnd < now && subscription.autoRenew) {
      const newPeriodStart = subscription.currentPeriodEnd;
      const newPeriodEnd = new Date(newPeriodStart);
      newPeriodEnd.setMonth(newPeriodEnd.getMonth() + 1);

      const renewedSubscription = await prisma.businessSubscription.update({
        where: { branchId },
        data: {
          currentPeriodStart: newPeriodStart,
          currentPeriodEnd: newPeriodEnd,
          nextBillingDate: newPeriodEnd,
          // Reset usage counters
          extraEmployeesCount: 0,
          extraEmployeeTotalFee: new Decimal(0),
        },
      });

      return renewedSubscription;
    }

    return subscription;
  } catch (error) {
    console.error('❌ Failed to renew subscription:', error);
    throw error;
  }
}

/**
 * Count active employees across all branches of a business
 */
export async function countActiveEmployeesInBusiness(businessId: string): Promise<number> {
  try {
    const prisma = await getPrisma();
    const count = await prisma.employee.count({
      where: {
        branch: {
          businessId: businessId,
        },
        isActive: true,
      },
    });

    return count;
  } catch (error) {
    console.error(`❌ Error counting employees for business ${businessId}:`, error);
    throw new Error('Failed to count business employees');
  }
}

/**
 * Get detailed employee count breakdown for a business
 */
export async function getBusinessEmployeeBreakdown(businessId: string) {
  try {
    const prisma = await getPrisma();
    // Count total employees in business
    const totalEmployees = await countActiveEmployeesInBusiness(businessId);

    // Get count per branch
    const branchesWithCounts = await prisma.branch.findMany({
      where: {
        businessId: businessId,
      },
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            employee: {
              where: {
                isActive: true,
              },
            },
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    // Format branch data
    const branches = branchesWithCounts.map((branch) => ({
      id: branch.id,
      name: branch.name,
      employeeCount: branch._count.employee,
    }));

    return {
      totalEmployees,
      branches,
    };
  } catch (error) {
    console.error(`❌ Error getting employee breakdown for business ${businessId}:`, error);
    throw new Error('Failed to get employee breakdown');
  }
}

/**
 * Check if business exceeds employee limits for billing
 */
export async function checkBusinessBillingEligibility(businessId: string, freeTierLimit = 10) {
  try {
    const totalEmployees = await countActiveEmployeesInBusiness(businessId);
    const exceedsFreeTier = totalEmployees > freeTierLimit;
    const extraEmployees = Math.max(0, totalEmployees - freeTierLimit);

    return {
      totalEmployees,
      freeTierLimit,
      exceedsFreeTier,
      extraEmployees,
      isEligibleForBilling: exceedsFreeTier,
    };
  } catch (error) {
    console.error(`❌ Error checking billing eligibility for business ${businessId}:`, error);
    throw new Error('Failed to check billing eligibility');
  }
}

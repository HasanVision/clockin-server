// import { getBranchCountryCode, getCountryCurrency } from '../../private/countryUtils/countryUtil';
// import { CountryCode } from '@prisma/client';
// import { getPrisma } from 'src/db/prisma.service';
// import {
//   brancSubscriptionPlanDetails,
//   countActiveEmployeesInBranch,
//   getBillableEmployeeCount,
// } from '../../private/branch/Owner/createBranch/create-branch';

// import { Decimal } from '@prisma/client/runtime/client';

// export async function getCountryPricing(planName: string, branchId: string) {
//   try {
//     const prisma = await getPrisma();
//     // Get country code from branch address
//     const countryCode = await getBranchCountryCode(branchId);

//     const currencyConfig = await getCountryCurrency(countryCode);

//     const countryPrice = await prisma.countryPrice.findFirst({
//       where: {
//         plan: { name: planName },
//         country: { name: countryCode },
//       },
//       include: {
//         plan: true,
//         country: true,
//       },
//     });

//     if (!countryPrice) {
//       return {
//         pricePerMonth: new Decimal(0),
//         extraEmployeeFee: new Decimal(10),
//         currency: currencyConfig,
//         countryCode,
//         isDefaultPricing: true,
//       };
//     }

//     return {
//       pricePerMonth: countryPrice.pricePerMonth,
//       extraEmployeeFee: countryPrice.extraEmployeeFee,
//       currency: currencyConfig,
//       country: {
//         code: countryPrice.country.code,
//         name: countryPrice.country.name,
//       },
//       isDefaultPricing: false,
//     };
//   } catch (error) {
//     console.error('❌ [getCountryPricing] Error occurred:', {
//       error: error instanceof Error ? error.message : error,
//       stack: error instanceof Error ? error.stack : undefined,
//       planName,
//       branchId,
//     });
//     throw new Error('Failed to get country pricing');
//   }
// }

// export async function checkBranchBillingEligibility(branchId: string, CountryCode: CountryCode) {
//   try {
//     const prisma = await getPrisma();
//     const branchCountryCode = await getBranchCountryCode(branchId);

//     const effectiveCountryCode = branchCountryCode || CountryCode;

//     if (!effectiveCountryCode) {
//       throw new Error('No country code available from branch or parameter');
//     }

//     const planDetails = await brancSubscriptionPlanDetails(branchId);

//     const billableEmployees = await getBillableEmployeeCount(branchId);

//     if (!planDetails) {
//       return {
//         branchId,
//         employeeCount: 0,
//         freeTierLimit: 0,
//         exceedsFreeTier: false,
//         extraEmployees: 0,
//         isEligibleForBilling: false,
//         message: 'No subscription plan found',
//         hasActiveSubscription: false,
//         pricing: null,
//       };
//     }

//     // Get current employee count
//     const totalEmployees = await countActiveEmployeesInBranch(branchId);

//     const freeTierLimit = planDetails.includedEmployees;
//     const exceedsFreeTier = totalEmployees > freeTierLimit;
//     const extraEmployees = Math.max(0, totalEmployees - freeTierLimit);

//     // Check if the branch is still in trial period
//     const now = new Date();

//     const isInTrial = planDetails.trialEndsAt ? planDetails.trialEndsAt > now : false;

//     const isCurrentPeriodActive =
//       now >= planDetails.currentPeriodStart && now <= planDetails.currentPeriodEnd;

//     const isEligibleForBilling = exceedsFreeTier && !isInTrial && isCurrentPeriodActive;

//     const country = await prisma.country.findUnique({
//       where: { code: effectiveCountryCode },
//       include: {
//         countryPrices: {
//           where: { planId: planDetails.planId }, // Filter by plan
//         },
//         currency: true,
//       },
//     });

//     const countryPricing = country?.countryPrices?.[0];

//     if (!countryPricing) {
//       console.error('❌ [checkBranchBillingEligibility] No pricing found');
//       throw new Error(
//         `No pricing found for country ${CountryCode} and plan ${planDetails.planName}`,
//       );
//     }

//     const basePrice = countryPricing.pricePerMonth || new Decimal(0);
//     const extraFees = countryPricing.extraEmployeeFee.mul(extraEmployees);
//     const totalMonthlyCost = basePrice.plus(extraFees);

//     // Format the price properly using currency info
//     const formattedTotal = formatPrice(totalMonthlyCost, country?.currency);
//     const formattedBasePrice = formatPrice(basePrice, country?.currency);
//     const formattedExtraFees = formatPrice(extraFees, country?.currency);

//     const result = {
//       branchId,
//       planName: planDetails.planName,
//       totalEmployees,
//       freeTierLimit,
//       exceedsFreeTier,
//       extraEmployees,
//       isEligibleForBilling,
//       billableEmployees,

//       isInTrial,
//       isCurrentPeriodActive,
//       gracePeriodEmployees: totalEmployees - billableEmployees,
//       hasActiveSubscription: planDetails.isActive,
//       currentPeriodEnd: planDetails.currentPeriodEnd,
//       trialEndsAt: planDetails.trialEndsAt,
//       pricing: {
//         country: country?.name,
//         currency: country?.currency, // Now using the full currency object
//         extraEmployeeFee: countryPricing.extraEmployeeFee,
//         pricePerMonth: countryPricing.pricePerMonth,
//         totalMonthlyCost,
//         formattedTotal: formattedTotal, // Now properly formatted
//         formattedBasePrice: formattedBasePrice,
//         formattedExtraFees: formattedExtraFees,
//         extraEmployeesCount: extraEmployees,
//       },
//       message: isInTrial
//         ? `Free trial active until ${planDetails.trialEndsAt?.toISOString().split('T')[0]}`
//         : !isCurrentPeriodActive
//           ? `Subscription period ended on ${
//               planDetails.currentPeriodEnd.toISOString().split('T')[0]
//             }`
//           : exceedsFreeTier
//             ? `Exceeds free tier by ${extraEmployees} employees`
//             : `Within free tier limits (${totalEmployees}/${freeTierLimit} employees)`,
//     };

//     return result;
//   } catch (error) {
//     console.error(`❌ [checkBranchBillingEligibility] Error for branch ${branchId}:`, {
//       error: error instanceof Error ? error.message : error,
//       stack: error instanceof Error ? error.stack : undefined,
//       branchId,
//       CountryCode,
//     });
//     throw new Error('Failed to check branch billing eligibility');
//   }
// }

// function formatPrice(amount: Decimal, currency: any): string {
//   if (!amount || !currency) {
//     console.warn('⚠️ [formatPrice] Missing amount or currency');
//     return '0';
//   }

//   const formattedAmount = amount.toNumber().toFixed(currency.precision || 2);
//   let result;

//   if (currency.symbol === '$') {
//     result = `${currency.symbol}${formattedAmount}`;
//   } else {
//     result = `${formattedAmount} ${currency.symbol}`;
//   }

//   return result;
// }

// // public/getPricing.ts (or wherever your controller is)
// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { CountryCode } from '@prisma/client';
// import { getTranslatedPlan, Locale } from './config/plan-translation';

// export const getCountryPricingForVisitiors = async (req: Request, res: Response) => {
//   const localeParam = req.query['locale'] as string;
//   const validLocales: Locale[] = ['en', 'ar', 'fr', 'tr', 'es', 'de'];
//   const selectedLocale = validLocales.includes(localeParam as Locale)
//     ? (localeParam as Locale)
//     : (req.locale as Locale) || 'en';

//   let pricingCountry = req.geo?.country || req.country || 'US';
//   const prisma = await getPrisma();

//   // Filter out invalid values
//   if (!pricingCountry || pricingCountry === 'XX' || pricingCountry === 'unknown') {
//     console.warn('[getCountryPricing] ⚠️ Invalid country detected, defaulting to US');
//     pricingCountry = 'US';
//   }

//   try {
//     // Get pricing from database
//     let country = await prisma.country.findFirst({
//       where: {
//         code: pricingCountry as CountryCode,
//         isActive: true,
//       },
//       include: {
//         countryPrices: {
//           include: { plan: true },
//           orderBy: { plan: { includedEmployees: 'asc' } },
//         },
//         currency: true,
//       },
//     });

//     // Fallback to US if not found
//     if (!country || country.countryPrices.length === 0) {
//       console.warn(`⚠️ No pricing for ${pricingCountry}, falling back to US`);
//       country = await prisma.country.findFirst({
//         where: { code: 'US' as CountryCode, isActive: true },
//         include: {
//           countryPrices: { include: { plan: true } },
//           currency: true,
//         },
//       });
//     }

//     if (!country) {
//       console.error('[getCountryPricing] ❌ No country found in database');
//       return res.status(404).json({ error: 'No pricing available' });
//     }

//     // Build response with translations
//     const pricingResponse = {
//       locale: selectedLocale,
//       country: {
//         code: country.code,
//         name: country.name,
//         currency: country.currency,
//         symbol: country.currency?.symbol ?? null,
//         locale: country.currency?.locale ?? null,
//       },
//       pricingSource: {
//         countryUsed: country.code,
//         detectedCountry: pricingCountry,
//         source: req.geo?.country ? 'vercel' : 'fallback',
//       },
//       userGeo: {
//         country: req.geo?.country,
//         city: req.geo?.city,
//         timezone: req.geo?.timezone,
//         continent: req.geo?.continent,
//       },
//       plans: country.countryPrices.map((price: any) => {
//         const translatedPlan = getTranslatedPlan(price.plan.name, selectedLocale);
//         return {
//           countryPriceId: price.id,
//           planId: price.planId,
//           planName: translatedPlan.name,
//           description: translatedPlan.description,
//           features: translatedPlan.features,
//           includedEmployees: price.plan.includedEmployees,
//           billingCycle: price.plan.billingCycle,
//           trialPeriodDays: price.plan.trialPeriodDays,
//           isActive: price.plan.isActive,
//           isCustom: price.plan.isCustom,
//           maxBranches: price.plan.maxBranches,
//           maxStorage: price.plan.maxStorage,
//           pricePerMonth: Number(price.pricePerMonth),
//           extraEmployeeFee: Number(price.extraEmployeeFee),
//           currency: price.currencyCode,
//         };
//       }),
//     };

//     return res.json(pricingResponse);
//   } catch (error) {
//     console.error('[getCountryPricing] ❌ Error:', error);
//     return res.status(500).json({ error: 'Internal server error' });
//   }
// };

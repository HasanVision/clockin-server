import type { Request, Response } from 'express';
import { db } from '../../prisma/db';
import { getTranslatedPlan, type Locale } from './config/plan-translation';
// CountryCode — see note below; path to verify

export const getCountryPricingForVisitiors = async (req: Request, res: Response) => {
  const localeParam = req.query['locale'] as string;
  const validLocales: Locale[] = ['en', 'ar', 'fr', 'tr', 'es', 'de'];
  const selectedLocale = validLocales.includes(localeParam as Locale)
    ? (localeParam as Locale)
    : (req.locale as Locale) || 'en';

  let pricingCountry = req.geo?.country || req.country || 'US';

  if (!pricingCountry || pricingCountry === 'XX' || pricingCountry === 'unknown') {
    console.warn('[getCountryPricing] ⚠️ Invalid country detected, defaulting to US');
    pricingCountry = 'US';
  }

  try {
    let country = await db.orm.public.Country
      .where({
        code: pricingCountry as any,
        isActive: true,
      })
      .include('countryPrices', (cp) =>
        cp
          .include('plan', (p) => p)
          .orderBy((p) => p.plan.includedEmployees.asc()),
      )
      // .include('currency', (c) => c)
      .first();

    if (!country || country.countryPrices.length === 0) {
      console.warn(`⚠️ No pricing for ${pricingCountry}, falling back to US`);
      country = await db.orm.public.Country
        .where({ code: 'US' as any, isActive: true })
        .include('countryPrices', (cp) => cp.include('plan', (p) => p))
        // .include('currency', (c) => c)
        .first();
    }

    if (!country) {
      console.error('[getCountryPricing] ❌ No country found in database');
      return res.status(404).json({ error: 'No pricing available' });
    }

    const pricingResponse = {
      locale: selectedLocale,
      country: {
        code: country.code,
        name: country.name,
        // currency: country.currency,
        // symbol: country.currency?.symbol ?? null,
        // locale: country.currency?.locale ?? null,
      },
      pricingSource: {
        countryUsed: country.code,
        detectedCountry: pricingCountry,
        source: req.geo?.country ? 'vercel' : 'fallback',
      },
      userGeo: {
        country: req.geo?.country,
        city: req.geo?.city,
        timezone: req.geo?.timezone,
        continent: req.geo?.continent,
      },
      plans: country.countryPrices.map((price: any) => {
        const translatedPlan = getTranslatedPlan(price.plan.name, selectedLocale);
        return {
          countryPriceId: price.id,
          planId: price.planId,
          planName: translatedPlan.name,
          description: translatedPlan.description,
          features: translatedPlan.features,
          includedEmployees: price.plan.includedEmployees,
          billingCycle: price.plan.billingCycle,
          trialPeriodDays: price.plan.trialPeriodDays,
          isActive: price.plan.isActive,
          isCustom: price.plan.isCustom,
          maxBranches: price.plan.maxBranches,
          maxStorage: price.plan.maxStorage,
          pricePerMonth: Number(price.pricePerMonth),
          extraEmployeeFee: Number(price.extraEmployeeFee),
          currency: price.currencyCode,
        };
      }),
    };

    return res.json(pricingResponse);
  } catch (error) {
    console.error('[getCountryPricing] ❌ Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
// routes/session.routes.ts
import { Router } from 'express';
import { db } from '../../../prisma/db';
import { attachVercelGeoData } from '../middleware/vercel-geo.middleware.js';
import { randomUUID } from 'node:crypto';

const router = Router();

// Sync session - Create or get existing session
router.post('/session/sync', attachVercelGeoData, async (req, res) => {
  try {
    const { visitorSessionId } = req.body;
    const ip = (req.headers['x-forwarded-for'] as string) || req.ip || 'unknown';
    const userAgent = req.headers['user-agent'];

    if (!visitorSessionId) {
      return res.status(400).json({ error: 'visitorSessionId is required' });
    }

    // visitorSessionId is unique → .first({ ... })
    let session = await db.orm.public.VisitorConsent
      .first({ visitorSessionId });

    if (!session) {
      session = await db.orm.public.VisitorConsent.create({
         id: randomUUID(),
        visitorSessionId,
        ip,
        cookieConsent: false,
        analyticsCookies: false,
        functionalCookies: true,
        consentVersion: '1.0',
        consentMethod: 'implied',
        updatedAt: new Date(), // remove if @default(now()) in schema
      });
    } else {
      session = await db.orm.public.VisitorConsent
        .where({ visitorSessionId })
        .update({
          ip,
          updatedAt: new Date(),
        });
    }

    if (!session) {
      throw new Error(`Failed to sync session for ${visitorSessionId}`);
    }

    // Also update or create VisitorGeo for analytics
    if (req.geo) {
      const geo = req.geo; // capture to preserve narrowing inside async callback

      db.transaction(async (tx) => {
        const existingGeo = await tx.orm.public.VisitorGeo.first({ ip });

        if (existingGeo) {
          await tx.orm.public.VisitorGeo
            .where({ ip })
            .update({
              requestCount: existingGeo.requestCount + 1,
              country: geo.country,
              countryName: geo.country,
              region: geo.countryRegion,
              city: geo.city,
              timezone: geo.timezone,
              latitude: geo.latitude ? parseFloat(geo.latitude) : null,
longitude: geo.longitude ? parseFloat(geo.longitude) : null,
userAgent: userAgent ?? null,

              updatedAt: new Date(),
            });
        } else {
          await tx.orm.public.VisitorGeo.create({
            ip,
            country: geo.country || 'Unknown',
            countryName: geo.country || 'Unknown',
            region: geo.countryRegion,
            city: geo.city,
            timezone: geo.timezone,
           latitude: geo.latitude ? parseFloat(geo.latitude) : null,
longitude: geo.longitude ? parseFloat(geo.longitude) : null,
userAgent: userAgent ?? null,

            requestCount: 1,
            updatedAt: new Date(), // remove if @default(now()) in schema
          });
        }
      }).catch((error) => {
        console.error('[SessionSync] Failed to update VisitorGeo:', error);
      });
    }

    return res.json({
      success: true,
      session: {
        visitorSessionId: session.visitorSessionId,
        cookieConsent: session.cookieConsent,
        analyticsCookies: session.analyticsCookies,
        functionalCookies: session.functionalCookies,
        consentVersion: session.consentVersion,
        consentMethod: session.consentMethod,
      },
    });
  } catch (error) {
    console.error('[SessionSync] Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Update consent
router.post('/session/consent', async (req, res) => {
  try {
    const {
      visitorSessionId,
      cookieConsent,
      analyticsCookies,
      consentVersion,
      consentMethod,
    } = req.body;

    if (!visitorSessionId) {
      return res.status(400).json({ error: 'visitorSessionId is required' });
    }

    const consent = await db.orm.public.VisitorConsent
      .where({ visitorSessionId })
      .update({
        cookieConsent: cookieConsent ?? false,
        analyticsCookies: analyticsCookies ?? false,
        consentVersion: consentVersion || '1.0',
        consentMethod: consentMethod || 'explicit',
        updatedAt: new Date(),
      });

    // Prisma 8: update returns T | null instead of throwing P2025
    if (!consent) {
      return res.status(404).json({ error: 'Consent not found' });
    }

    return res.json({
      success: true,
      consent: {
        cookieConsent: consent.cookieConsent,
        analyticsCookies: consent.analyticsCookies,
        functionalCookies: consent.functionalCookies,
      },
    });
  } catch (error) {
    console.error('[ConsentUpdate] Error:', error);
    return res.status(500).json({ error: 'Failed to update consent' });
  }
});

// Get consent status
router.get('/session/consent/:visitorSessionId', async (req, res) => {
  try {
    const { visitorSessionId } = req.params;

    const consent = await db.orm.public.VisitorConsent
      .first({ visitorSessionId });

    if (!consent) {
      return res.json({
        hasConsent: false,
        consent: null,
      });
    }

    return res.json({
      hasConsent: consent.cookieConsent,
      consent: {
        cookieConsent: consent.cookieConsent,
        analyticsCookies: consent.analyticsCookies,
        functionalCookies: consent.functionalCookies,
      },
    });
  } catch (error) {
    console.error('[GetConsent] Error:', error);
    return res.status(500).json({ error: 'Failed to get consent' });
  }
});

export default router;
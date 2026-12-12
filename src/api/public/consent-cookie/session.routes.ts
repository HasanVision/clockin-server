// // routes/session.routes.ts
// import { Router } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { attachVercelGeoData } from '../middleware/vercel-geo.middleware';

// const router = Router();

// // Sync session - Create or get existing session
// router.post('/session/sync', attachVercelGeoData, async (req, res) => {
//   try {
//     const prisma = await getPrisma();

//     const { visitorSessionId } = req.body;
//     const ip = (req.headers['x-forwarded-for'] as string) || req.ip || 'unknown';
//     const userAgent = req.headers['user-agent'];

//     if (!visitorSessionId) {
//       return res.status(400).json({ error: 'visitorSessionId is required' });
//     }

//     // Check if session exists
//     let session = await prisma.visitorConsent.findUnique({
//       where: { visitorSessionId },
//     });

//     if (!session) {
//       // Create new session
//       session = await prisma.visitorConsent.create({
//         data: {
//           visitorSessionId,
//           ip,
//           cookieConsent: false,
//           analyticsCookies: false,

//           functionalCookies: true,
//           consentVersion: '1.0',
//           consentMethod: 'implied',
//         },
//       });
//     } else {
//       // Update existing session with latest IP and user agent
//       session = await prisma.visitorConsent.update({
//         where: { visitorSessionId },
//         data: {
//           ip,
//           updatedAt: new Date(),
//         },
//       });
//     }

//     // Also update or create VisitorGeo for analytics
//     if (req.geo) {
//       await prisma.visitorGeo
//         .upsert({
//           where: { ip },
//           update: {
//             requestCount: { increment: 1 },
//             country: req.geo.country,
//             countryName: req.geo.country,
//             region: req.geo.countryRegion,
//             city: req.geo.city,
//             timezone: req.geo.timezone,
//             latitude: req.geo.latitude ? parseFloat(req.geo.latitude) : undefined,
//             longitude: req.geo.longitude ? parseFloat(req.geo.longitude) : undefined,
//             userAgent,
//           },
//           create: {
//             ip,
//             country: req.geo.country || 'Unknown',
//             countryName: req.geo.country || 'Unknown',
//             region: req.geo.countryRegion,
//             city: req.geo.city,
//             timezone: req.geo.timezone,
//             latitude: req.geo.latitude ? parseFloat(req.geo.latitude) : undefined,
//             longitude: req.geo.longitude ? parseFloat(req.geo.longitude) : undefined,
//             userAgent,

//             requestCount: 1,
//           },
//         })
//         .catch((error) => {
//           console.error('[SessionSync] Failed to update VisitorGeo:', error);
//         });
//     }

//     return res.json({
//       success: true,
//       session: {
//         visitorSessionId: session.visitorSessionId,
//         cookieConsent: session.cookieConsent,
//         analyticsCookies: session.analyticsCookies,

//         functionalCookies: session.functionalCookies,
//         consentVersion: session.consentVersion,
//         consentMethod: session.consentMethod,
//       },
//     });
//   } catch (error) {
//     console.error('[SessionSync] Error:', error);
//     return res.status(500).json({ error: 'Internal server error' });
//   }
// });

// // Update consent
// router.post('/session/consent', async (req, res) => {
//   try {
//     const {
//       visitorSessionId,
//       cookieConsent,
//       analyticsCookies,

//       consentVersion,
//       consentMethod,
//     } = req.body;

//     if (!visitorSessionId) {
//       return res.status(400).json({ error: 'visitorSessionId is required' });
//     }
//     const prisma = await getPrisma();

//     const consent = await prisma.visitorConsent.update({
//       where: { visitorSessionId },
//       data: {
//         cookieConsent: cookieConsent ?? false,
//         analyticsCookies: analyticsCookies ?? false,

//         consentVersion: consentVersion || '1.0',
//         consentMethod: consentMethod || 'explicit',
//         updatedAt: new Date(),
//       },
//     });

//     return res.json({
//       success: true,
//       consent: {
//         cookieConsent: consent.cookieConsent,
//         analyticsCookies: consent.analyticsCookies,

//         functionalCookies: consent.functionalCookies,
//       },
//     });
//   } catch (error) {
//     console.error('[ConsentUpdate] Error:', error);
//     return res.status(500).json({ error: 'Failed to update consent' });
//   }
// });

// // Get consent status
// router.get('/session/consent/:visitorSessionId', async (req, res) => {
//   try {
//     const { visitorSessionId } = req.params;
//     const prisma = await getPrisma();

//     const consent = await prisma.visitorConsent.findUnique({
//       where: { visitorSessionId },
//     });

//     if (!consent) {
//       return res.json({
//         hasConsent: false,
//         consent: null,
//       });
//     }

//     return res.json({
//       hasConsent: consent.cookieConsent,
//       consent: {
//         cookieConsent: consent.cookieConsent,
//         analyticsCookies: consent.analyticsCookies,

//         functionalCookies: consent.functionalCookies,
//       },
//     });
//   } catch (error) {
//     console.error('[GetConsent] Error:', error);
//     return res.status(500).json({ error: 'Failed to get consent' });
//   }
// });

// export default router;

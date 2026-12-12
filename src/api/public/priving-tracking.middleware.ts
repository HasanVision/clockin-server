// // middleware/tracking.middleware.ts
// import { Request, Response, NextFunction } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// interface TrackingData {
//   event: string;
//   path?: string;
//   source?: string;
//   referrer?: string;
//   userAgent?: string;
//   ip?: string;
//   country?: string | null; // Allow null
//   region?: string | null;
//   city?: string | null;
//   continent?: string | null;
//   latitude?: string | null;
//   longitude?: string | null;
//   timezone?: string | null;
//   visitorSessionId?: string;
// }

// export const trackPricingVisit = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const prisma = await getPrisma();

//     const anonymousSessionId =
//       (req.headers['x-anonymous-id'] as string) ||
//       req.body?.anonymousId ||
//       req.cookies?.['visitor_session_id'];

//     // Extract tracking data using req.geo from attachVercelGeoData middleware
//     const trackingData: TrackingData = {
//       event: 'pricing_view',
//       path: req.originalUrl,
//       source: (req.query['utm_source'] as string) || (req.query['source'] as string),
//       referrer: (req.headers['referer'] as string) || (req.headers['referrer'] as string),
//       userAgent: req.headers['user-agent'],
//       ip: (req.headers['x-forwarded-for'] as string) || req.ip || req.socket.remoteAddress,

//       // Use Vercel geo data from middleware
//       country: req.geo?.country,
//       region: req.geo?.countryRegion,
//       city: req.geo?.city,
//       continent: req.geo?.continent,
//       latitude: req.geo?.latitude,
//       longitude: req.geo?.longitude,
//       timezone: req.geo?.timezone,

//       visitorSessionId: anonymousSessionId,
//     };

//     // Store in database asynchronously (don't await)
//     prisma.publicPageEvent
//       .create({
//         data: trackingData,
//       })
//       .catch((error) => {
//         console.error('[TrackingMiddleware] Failed to store tracking data:', error);
//       });
//   } catch (error) {
//     // Don't let tracking errors affect the main request
//     console.error('[TrackingMiddleware] Error in tracking:', error);
//   }

//   next();
// };

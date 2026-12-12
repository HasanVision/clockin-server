import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';
import { db } from '../../prisma/db';

interface TrackingData {
  event: string;
  path?: string;
  source?: string;
  referrer?: string;
  userAgent?: string;
  ip?: string;
  country?: string | null;
  region?: string | null;
  city?: string | null;
  continent?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  timezone?: string | null;
  visitorSessionId?: string;
}

export const trackPricingVisit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const anonymousSessionId =
      (req.headers['x-anonymous-id'] as string) ||
      req.body?.anonymousId ||
      req.cookies?.['visitor_session_id'];

    const trackingData: any = {
      event: 'pricing_view',
      path: req.originalUrl,
      source: (req.query['utm_source'] as string) || (req.query['source'] as string),
      referrer: (req.headers['referer'] as string) || (req.headers['referrer'] as string),
      userAgent: req.headers['user-agent'],
      ip: (req.headers['x-forwarded-for'] as string) || req.ip || req.socket.remoteAddress,

      country: req.geo?.country ?? null,
      region: req.geo?.countryRegion ?? null,
      city: req.geo?.city ?? null,
      continent: req.geo?.continent ?? null,
      latitude: req.geo?.latitude ?? null,
      longitude: req.geo?.longitude ?? null,
      timezone: req.geo?.timezone ?? null,

      visitorSessionId: anonymousSessionId,
    };

    // Fire-and-forget: Prisma 8 queries only execute on `await`,
    // so wrap in an async IIFE — otherwise the query may never run.
    void (async () => {
      try {
        await db.orm.public.PublicPageEvent.create({
          id: randomUUID(),              // required if no DB default
          event: trackingData.event,
          path: trackingData.path ?? null,
          source: trackingData.source ?? null,
          referrer: trackingData.referrer ?? null,
          userAgent: trackingData.userAgent ?? null,
          ip: trackingData.ip ?? null,
          country: trackingData.country ?? null,
          region: trackingData.region ?? null,
          city: trackingData.city ?? null,
          continent: trackingData.continent ?? null,
          latitude: trackingData.latitude ?? null,
          longitude: trackingData.longitude ?? null,
          timezone: trackingData.timezone ?? null,
          visitorSessionId: trackingData.visitorSessionId ?? null,
          // updatedAt: new Date(),         // remove if @default(now()) in schema
        });
      } catch (error) {
        console.error('[TrackingMiddleware] Failed to store tracking data:', error);
      }
    })();
  } catch (error) {
    console.error('[TrackingMiddleware] Error in tracking:', error);
  }

  next();
};
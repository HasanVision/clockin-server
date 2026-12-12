// types/express/index.d.ts or wherever your global types are
import { SupportedCountry } from './geo/geo';
import { AuthPayload } from './auth';

export interface VercelGeoData {
  country: string | null;
  countryRegion: string | null;
  city: string | null;
  latitude: string | null;
  longitude: string | null;
  timezone: string | null;
  continent: string | null;
  ip: string | null;
  acceptLanguage: string | null;
  userAgent: string | null;
}

declare global {
  namespace Express {
    interface Request {
      userId: string;
      profileId: string;
      country: SupportedCountry;
      locale: string;
      io?: SocketIO.Server;
      id: string;
      auth: AuthPayload; //to store parsed auth info from middleware
      timezone: string;
      isAdminRequest: boolean;
      
      geo?: VercelGeoData;
      vercelGeo?: VercelGeoData; // alternative name if you prefer
      
      // Convenience properties
      detectedCountry?: string;
      detectedCity?: string;
      detectedTimezone?: string;

      headers: IncomingHttpHeaders & {
        'profile-id'?: string;
      };
    }
  }
}
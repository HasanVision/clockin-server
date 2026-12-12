// // middleware/vercel-geo.middleware.ts

// import { Request, Response, NextFunction } from 'express';
// import { VercelGeoData } from '../../../types/express';
// import { SupportedCountry } from '../../../types/geo/geo';

// export const attachVercelGeoData = (req: Request, res: Response, next: NextFunction) => {
//   const geoData: VercelGeoData = {
//     country: (req.headers['x-vercel-ip-country'] as string) || null,
//     countryRegion: (req.headers['x-vercel-ip-country-region'] as string) || null,
//     city: (req.headers['x-vercel-ip-city'] as string) || null,
//     latitude: (req.headers['x-vercel-ip-latitude'] as string) || null,
//     longitude: (req.headers['x-vercel-ip-longitude'] as string) || null,
//     timezone: (req.headers['x-vercel-ip-timezone'] as string) || null,
//     continent: (req.headers['x-vercel-ip-continent'] as string) || null,
//     ip: (req.headers['x-forwarded-for'] as string) || (req.headers['x-real-ip'] as string) || null,
//     acceptLanguage: (req.headers['accept-language'] as string) || null,
//     userAgent: (req.headers['user-agent'] as string) || null,
//   };

//   req.geo = geoData;
//   req.vercelGeo = geoData; // alternative

//   if (!req.detectedCountry && geoData.country) {
//     req.detectedCountry = geoData.country;
//   }

//   if (!req.detectedCity && geoData.city) {
//     req.detectedCity = geoData.city;
//   }

//   if (!req.detectedTimezone && geoData.timezone) {
//     req.detectedTimezone = geoData.timezone;
//   }

//   // If country is not already set by other middleware, set it
//   if (!req.country && geoData.country && geoData.country !== 'XX') {
//     req.country = geoData.country as SupportedCountry;
//   } else if (geoData.country === 'XX') {
//   } else if (req.country) {
//   }

//   next();
// };

// import { Request, Response, NextFunction } from 'express';
// import{ prisma} from '@prisma/db';
// import getClientBrowserLanguage from '../getClientBrowserLanguage';
// import { isbot, isbotPattern, isbotMatch } from 'isbot';
// import rateLimit from 'express-rate-limit';

// export const botRateLimiter = rateLimit({
//   windowMs: 10 * 60 * 1000, // 10 minutes
//   max: 20, // Lower limit for bots
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: 'Bot request limit exceeded.',
// });

// const visitorGeo = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     let userIp: string | null = null;
//     const ua = req.headers['user-agent'] || '';

//     if (req.session) {
//       return next();
//     }

//     // Get client IP
//     if (req.headers['x-vercel-ip']) {
//       userIp = req.headers['x-vercel-ip'] as string;
//     } else if (req.headers['x-forwarded-for']) {
//       userIp = (req.headers['x-forwarded-for'] as string).split(',')[0].trim();
//     }

//     if (!userIp) {
//       return next();
//     }

//     if (req.headers['x-vercel-revalidate'] || ua.includes('vercel')) {
//       return next(); // skip Vercel SSR
//     }

//     if (isbot(ua)) {
//       const pattern = isbotPattern(ua);
//       const matchDetails = isbotMatch(ua);

//       if (pattern?.includes('googlebot')) {
//         // You might want to track Googlebot differently
//       } else if (pattern?.includes('twitterbot')) {
//         // Skip tracking for other bots
//         return next();
//       }
//       return botRateLimiter(req, res, next); // Apply bot limit
//     }

//     // Localhost handling
//     if (['127.0.0.1', '::1'].includes(userIp)) {
//       userIp = '8.8.8.8'; // Test IP
//     }

//     // Use Vercel geo headers
//     const geoData = {
//       ip: userIp,
//       countryName: decodeURIComponent(
//         req.headers['x-vercel-ip-country']?.toString() || ''
//       ),
//       region: decodeURIComponent(
//         req.headers['x-vercel-ip-country-region']?.toString() || ''
//       ),
//       city: decodeURIComponent(
//         req.headers['x-vercel-ip-city']?.toString() || ''
//       ),
//       cityCode: '',
//       latitude: parseFloat(
//         req.headers['x-vercel-ip-latitude']?.toString() || '0'
//       ),
//       longitude: parseFloat(
//         req.headers['x-vercel-ip-longitude']?.toString() || '0'
//       ),
//       timezone: decodeURIComponent(
//         req.headers['x-vercel-ip-timezone']?.toString() || ''
//       ),
//       network: '',
//       inEu: false,
//       country: decodeURIComponent(
//         req.headers['x-vercel-ip-country']?.toString() || ''
//       ),
//       regionCode: decodeURIComponent(
//         req.headers['x-vercel-ip-country-region']?.toString() || ''
//       ),
//       ipVersion: userIp.includes(':') ? 'IPv6' : 'IPv4',
//       lang: getClientBrowserLanguage(req),
//       isBot: isbot(ua),
//       userAgent: ua,
//       botPattern: isbotPattern(ua) || null,
//     };

//     // Set EU status
//     const euCountries = [
//       'AT',
//       'BE',
//       'BG',
//       'CY',
//       'CZ',
//       'DE',
//       'DK',
//       'EE',
//       'ES',
//       'FI',
//       'FR',
//       'GR',
//       'HR',
//       'HU',
//       'IE',
//       'IT',
//       'LT',
//       'LU',
//       'LV',
//       'MT',
//       'NL',
//       'PL',
//       'PT',
//       'RO',
//       'SE',
//       'SI',
//       'SK',
//     ];
//     geoData.inEu = euCountries.includes(geoData.country);

//     // Upsert record
//     await prisma.visitorGeo.upsert({
//       where: { ip: userIp },
//       create: {
//         ...geoData,
//         requestCount: 1,
//         botDetails: geoData.isBot
//           ? {
//               pattern: geoData.botPattern,
//               userAgent: ua,
//             }
//           : undefined,
//       },
//       update: {
//         ...geoData,
//         requestCount: { increment: 1 },
//         updatedAt: new Date(),
//         // Only update botDetails if it's a bot
//         ...(geoData.isBot
//           ? {
//               botDetails: {
//                 pattern: geoData.botPattern,
//                 userAgent: ua,
//               },
//             }
//           : {}),
//       },
//     });

//     next();
//   } catch (error) {
//     console.error('Geo middleware error:', error);
//     next();
//   }
// };

// export default visitorGeo;

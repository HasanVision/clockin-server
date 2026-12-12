// import { Request, Response, NextFunction } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// const fetchAndStoreIPInfo = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     let userIp: string | undefined;
//     let isDevelopment = process.env['NODE_ENV'] === 'development';

//     userIp =
//       (req.headers['x-real-ip'] as string) ||
//       (req.headers['x-forwarded-for'] as string) ||
//       req.connection.remoteAddress ||
//       undefined;

//     if (isDevelopment || userIp === '127.0.0.1' || userIp === '::1') {
//       userIp = '8.8.8.8';
//       isDevelopment = true;
//     }

//     if (!userIp) {
//       return next();
//     }

//     const country = (req.headers['x-vercel-ip-country'] as string) || '';
//     const region = (req.headers['x-vercel-ip-country-region'] as string) || '';
//     const city = decodeURIComponent(req.headers['x-vercel-ip-city']?.toString() || '');
//     const latitude = parseFloat(req.headers['x-vercel-ip-latitude'] as string) || 0;
//     const longitude = parseFloat(req.headers['x-vercel-ip-longitude'] as string) || 0;

//     if (!userIp || !city || !country || !region) {
//       return next();
//     }

//     const userId = req.userId;
//     if (!userId) {
//       res.status(401).json({ error: 'Unauthorized' });
//       return next();
//     }

//     if (!userId) {
//       return next();
//     }

//     const existingIP = await prisma.busIpInfo.findUnique({
//       where: {
//         userId_ip: {
//           userId,
//           ip: userIp,
//         },
//       },
//     });

//     if (existingIP) {
//       await prisma.busIpInfo.update({
//         where: {
//           userId_ip: {
//             userId,
//             ip: userIp,
//           },
//         },
//         data: {
//           requestCount: existingIP.requestCount + 1,
//           updatedAt: new Date(),
//         },
//       });
//     } else {
//       await prisma.busIpInfo.create({
//         data: {
//           ip: userIp,
//           userId,
//           countryName: country,
//           region,
//           city,
//           latitude,
//           longitude,
//           country,
//           regionCode: region,
//           requestCount: 1,

//           cityCode: null,

//           network: '',
//           inEu: false,
//           ipVersion: 'IPv4', // Assuming IPv4 as default
//         },
//       });
//     }

//     next();
//   } catch (error) {
//     console.error('Error fetching or storing IP info:', error);
//     next();
//   }
// };

// export default fetchAndStoreIPInfo;

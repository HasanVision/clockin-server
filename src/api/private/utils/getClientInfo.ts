// // src/utils/getClientInfo.ts
// import { Request } from 'express';

// interface ClientInfo {
//   ipAddress?: string;
//   location?: {
//     country?: string;
//     region?: string;
//     city?: string;
//     latitude?: number;
//     longitude?: number;
//   };
//   userAgent?: string;
//   deviceId?: string;
//   isDevelopment: boolean;
// }

// export async function getClientInfo(req: Request): Promise<ClientInfo> {
//   try {
//     let ipAddress: string | undefined;
//     const isDevelopment = process.env['NODE_ENV'] === 'development';

//     // Get IP address (convert null to undefined)
//     ipAddress =
//       (req.headers['x-real-ip'] as string) ||
//       (req.headers['x-forwarded-for'] as string) ||
//       req.socket.remoteAddress ||
//       undefined;

//     if (
//       isDevelopment ||
//       !ipAddress ||
//       ['127.0.0.1', '::1'].includes(ipAddress)
//     ) {
//       ipAddress = '8.8.8.8';
//     }

//     // Helper to convert null to undefined
//     const safeString = (value: string | null | undefined) =>
//       value !== null ? value : undefined;

//     return {
//       ipAddress,
//       location: {
//         country: safeString(req.headers['x-vercel-ip-country'] as string),
//         region: safeString(req.headers['x-vercel-ip-country-region'] as string),
//         city: req.headers['x-vercel-ip-city']
//           ? decodeURIComponent(req.headers['x-vercel-ip-city'].toString())
//           : undefined,
//         latitude: req.headers['x-vercel-ip-latitude']
//           ? parseFloat(req.headers['x-vercel-ip-latitude'] as string)
//           : undefined,
//         longitude: req.headers['x-vercel-ip-longitude']
//           ? parseFloat(req.headers['x-vercel-ip-longitude'] as string)
//           : undefined,
//       },
//       userAgent: safeString(req.headers['user-agent']?.toString()),
//       deviceId: safeString(req.headers['x-device-id']?.toString()),
//       isDevelopment,
//     };
//   } catch (error) {
//     console.error('Error getting client info:', error);
//     return {
//       ipAddress: undefined,
//       location: undefined,
//       userAgent: undefined,
//       isDevelopment: process.env['NODE_ENV'] === 'development',
//     };
//   }
// }

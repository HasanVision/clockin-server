// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import tzLookup from '@photostructure/tz-lookup'; // Replace geoTz

// export const updateBranchAddress: RequestHandler = async (req, res) => {
//   const branchId = req.params['branchId'][0];

//   try {
//     const prisma = await getPrisma();
//     if (!branchId) {
//       console.warn('[updateBranchAddress] ❌ Missing branchId');
//       return res.status(400).json({
//         success: false,
//         error: 'Branch ID is required',
//       });
//     }

//     const addressPayload = req.body;

//     if (!addressPayload || typeof addressPayload !== 'object') {
//       console.warn('[updateBranchAddress] ❌ Invalid address payload');
//       return res.status(400).json({
//         success: false,
//         error: 'Invalid address data',
//       });
//     }

//     const lat = Number(addressPayload.lat);
//     const lon = Number(addressPayload.lon);

//     // Validate coordinates
//     if (isNaN(lat) || isNaN(lon)) {
//       return res.status(400).json({
//         success: false,
//         error: 'Valid latitude and longitude are required',
//       });
//     }

//     let resolvedTimezone = 'UTC';
//     try {
//       resolvedTimezone = tzLookup(lat, lon);
//     } catch (tzError) {
//       console.warn('[updateBranchAddress] ⚠️ Timezone lookup failed, using UTC:', tzError);
//       resolvedTimezone = 'UTC';
//     }

//     // Get country by isoCode
//     const country = await prisma.country.findUnique({
//       where: { code: addressPayload.isoCode },
//     });

//     if (!country) {
//       console.warn('[updateBranchAddress] ❌ Country not found', {
//         isoCode: addressPayload.isoCode,
//       });
//       return res.status(400).json({
//         success: false,
//         error: `Country with code "${addressPayload.isoCode}" not found`,
//       });
//     }

//     // Verify branch exists and user has access
//     const branch = await prisma.branch.findFirst({
//       where: {
//         id: branchId as string,
//         business: {
//           userId: req.userId,
//         },
//       },
//       select: { id: true },
//     });

//     if (!branch?.id) {
//       console.warn('[updateBranchAddress] ❌ Branch not found or access denied', {
//         branchId,
//         userId: req.userId,
//       });

//       return res.status(403).json({
//         success: false,
//         error: 'Branch not found or access denied',
//       });
//     }

//     // Get or create timezone record
//     let timezoneRecord = await prisma.timezone.findUnique({
//       where: { name: resolvedTimezone },
//     });

//     if (!timezoneRecord) {
//       timezoneRecord = await prisma.timezone.create({
//         data: { name: resolvedTimezone },
//       });
//     }

//     // Prepare address data
//     const cleanAddressData = {
//       name: addressPayload.name,
//       houseNumber: addressPayload.houseNumber,
//       street: addressPayload.street,
//       city: addressPayload.city,
//       state: addressPayload.state,
//       country: addressPayload.country,
//       postalCode: addressPayload.postalCode,
//       isoCode: addressPayload.isoCode || country.code,
//       neighbourhood: addressPayload.neighbourhood,
//       stateDistrict: addressPayload.stateDistrict,
//       quarter: addressPayload.quarter,
//       lat: addressPayload.lat,
//       lon: addressPayload.lon,
//       isPrimary: addressPayload.isPrimary ?? true,
//       isVerified: addressPayload.isVerified ?? false,
//       isActive: true,
//       osmId: addressPayload.osmId,
//       osmType: addressPayload.osmType,
//       placeId: addressPayload.placeId,
//       placeRank: addressPayload.placeRank,
//       importance: addressPayload.importance,
//       bboxSouth: addressPayload.bboxSouth,
//       bboxNorth: addressPayload.bboxNorth,
//       bboxWest: addressPayload.bboxWest,
//       bboxEast: addressPayload.bboxEast,
//       branchId: branchId,
//     };

//     // Execute transaction
//     const result = await prisma.$transaction(async (tx) => {
//       // Update branch with country code and timezone
//       await tx.branch.update({
//         where: { id: branchId },
//         data: {
//           countryCode: country.code,
//           timezoneId: timezoneRecord.id,
//         },
//       });

//       // If setting as primary, unset other primary addresses for this branch
//       if (cleanAddressData.isPrimary) {
//         await tx.branchAddress.updateMany({
//           where: {
//             branchId: branchId,
//             isPrimary: true,
//             isActive: true,
//           },
//           data: { isPrimary: false },
//         });
//       }

//       // Check if address already exists
//       const existingAddress = await tx.branchAddress.findFirst({
//         where: {
//           branchId: branchId,
//           isActive: true,
//         },
//       });

//       if (existingAddress) {
//         // Update existing address
//         return await tx.branchAddress.update({
//           where: { id: existingAddress.id },
//           data: cleanAddressData,
//         });
//       } else {
//         // Create new address
//         return await tx.branchAddress.create({
//           data: {
//             ...cleanAddressData,
//             branchId: branchId,
//           },
//         });
//       }
//     });

//     return res.status(200).json({
//       success: true,
//       data: result,
//       message: 'Address saved successfully',
//     });
//   } catch (error) {
//     console.error('[updateBranchAddress] ❌ Error occurred', {
//       branchId,
//       error: error instanceof Error ? error.message : error,
//       stack: error instanceof Error ? error.stack : undefined,
//     });

//     return res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       details: process.env['NODE_ENV'] === 'development' ? String(error) : undefined,
//     });
//   }
// };

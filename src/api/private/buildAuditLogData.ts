// import { getClientInfo } from './utils/getClientInfo';

// type BuildAuditLogOptions = {
//   action: string;
//   description?: string;
//   userId: string;
//   businessId: string;
//   targetType?: string;
//   targetId?: string;
//   before?: any;
//   after?: any;
//   updatedFields?: string[];
//   requestId?: string;
//   profileId?: string | null;
//   clientInfo?: Awaited<ReturnType<typeof getClientInfo>>;
//   metadata?: Record<string, any>;
//   status?: 'SUCCESS' | 'FAILED';
// };

// export function buildAuditLogData({
//   action,
//   description,
//   userId,
//   businessId,
//   targetType,
//   targetId,
//   before,
//   after,
//   updatedFields,
//   requestId,
//   profileId,
//   clientInfo,
//   metadata,
//   status = 'SUCCESS',
// }: BuildAuditLogOptions) {
//   return {
//     action,
//     description,
//     user: { connect: { id: userId } },
//     business: { connect: { id: businessId } },
//     ...(profileId && { profile: { connect: { id: profileId } } }),
//     ...(targetType && { targetType }),
//     ...(targetId && { targetId }),
//     ...(before || after || updatedFields
//       ? {
//           changes: {
//             ...(before && { before }),
//             ...(after && { after }),
//             ...(updatedFields && { updatedFields }),
//           },
//         }
//       : {}),
//     ...(metadata && { metadata }),
//     ...(requestId && { requestId }),
//     source: 'api',
//     status,
//     ...(clientInfo?.ipAddress && { ipAddress: clientInfo.ipAddress }),
//     ...(clientInfo?.userAgent && { userAgent: clientInfo.userAgent }),
//     ...(clientInfo?.location && { location: clientInfo.location }),
//     ...(clientInfo?.deviceId && {
//       device: { connect: { id: clientInfo.deviceId } },
//     }),
//   };
// }

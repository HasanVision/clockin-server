// import { PutObjectCommand } from '@aws-sdk/client-s3';
// import { RequestHandler } from 'express';
// import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
// import s3Client from '../../../s3/s3Client';

// export const generateLogoPresignedUrl: RequestHandler = async (req, res) => {
//   const { fileName, fileType, fileSize } = req.body;
//   const currentProfileId = req.profileId;

//   const businessId = req.params['businessId'];

//   if (!fileName || !fileType) {
//     console.warn('Bad request: Missing fileName or fileType');
//     res.status(400).json({ error: 'File name and type are required.' });
//     return;
//   }

//   if (!fileName || !fileType || fileSize === undefined) {
//     console.warn('Bad request: Missing required fields');
//     res.status(400).json({ error: 'File name, type and size are required.' });

//     return;
//   }

//   if (fileSize > 5 * 1024 * 1024) {
//     console.warn('File size exceeds limit');
//     res.status(400).json({ error: 'File size must be less than 5MB' });
//     return;
//   }

//   const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
//   if (!allowedTypes.includes(fileType.toLowerCase())) {
//     console.warn('Invalid file type');
//     res
//       .status(400)
//       .json({ error: 'Only JPG, PNG, and GIF images are allowed' });
//     return;
//   }

//   try {
//     const baseName = fileName.replace(/\.[^/.]+$/, '');
//     const cleanName = baseName
//       .replace(/\s+/g, '-') // Replace spaces with hyphens
//       .replace(/[^a-zA-Z0-9-]/g, '') // Remove special chars
//       .toLowerCase() // Convert to lowercase
//       .substring(0, 20);
//     // Generate timestamp suffix
//     const timestamp = Date.now().toString().slice(-6); // Last 6 digits of timestamp

//     const extension = fileName.split('.').pop()?.toLowerCase() || '';

//     // Construct final filename
//     const newFileName = `${businessId}-${cleanName}-${timestamp}.${extension}`;
//     const objectKey = `logo/${businessId}/${newFileName}`;

//     // Generate presigned URL
//     const presignedUrl = await getSignedUrl(
//       s3Client,
//       new PutObjectCommand({
//         Bucket: process.env['BUCKET_NAME'],
//         Key: objectKey,
//         ContentType: fileType,
//       }),
//       { expiresIn: 300 }
//     );
//     const logoUrl = `https://${process.env['BUCKET_NAME']}.s3.${process.env['BUCKET_REGION']}.amazonaws.com/${objectKey}`;

//     res.json({
//       presignedUrl,
//       objectKey,
//       logoUrl,
//     });
//     return;
//   } catch (error) {
//     console.error('Error generating presigned logo URL:', error);
//     res.status(500).json({ error: 'Failed to generate presigned logo URL.' });
//   }
// };

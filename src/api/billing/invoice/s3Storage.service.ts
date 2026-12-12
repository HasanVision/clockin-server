// // services/s3Storage.service.ts
// import { PutObjectCommand } from '@aws-sdk/client-s3';
// import s3Client from '../../private/s3/s3Client';

// export async function uploadPDFToS3(
//   pdfBuffer: Buffer,
//   fileName: string
// ): Promise<string> {
//   const command = new PutObjectCommand({
//     Bucket: process.env['BUCKET_NAME'],
//     Key: `invoices/${fileName}`,
//     Body: pdfBuffer,
//     ContentType: 'application/pdf',
//   });

//   await s3Client.send(command);

//   // Return the S3 URL
//   return `https://${process.env['BUCKET_NAME']}.s3.${process.env['BUCKET_REGION']}.amazonaws.com/invoices/${fileName}`;
// }

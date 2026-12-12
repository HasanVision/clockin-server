import { z } from 'zod';

export const BusinessLogoSchema = z.object({
  id: z.string().uuid(),
  businessId: z.string().uuid(),
  url: z.string().url(),
  fileName: z.string(),
  fileType: z.string(),
  dimensions: z.string().optional(),
  checksum: z.string().optional(),
  uploadedAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  expiresAt: z.string().datetime().optional(),
  isActive: z.boolean(),
  tags: z.array(z.string()),
});

export type BusinessLogo = z.infer<typeof BusinessLogoSchema>;

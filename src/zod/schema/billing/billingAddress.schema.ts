import { z } from 'zod';
export const BillingAddressSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  
  // Company/Billing Information
  companyName: z.string().optional(),
  taxId: z.string().optional(), // VAT, GST, EIN, etc.
  email: z.string().email().optional(),
  phone: z.string().optional(),
  
  // Address fields (similar to physical address)
  addressLine1: z.string(),
  addressLine2: z.string().nullable().optional(),
  city: z.string(),
  state: z.string().nullable().optional(),
  postalCode: z.string(),
  countryCode: z.string(), // ISO country code
  countryName: z.string().optional(),
  
  // Billing Preferences
  isDefault: z.boolean().default(false),
  invoiceFormat: z.enum(['PDF', 'EMAIL', 'BOTH']).optional().default('PDF'),
  paymentTerms: z.number().int().optional(), // Net 30, Net 60, etc.
  
  // Tax specific fields
  taxExempt: z.boolean().default(false),
  taxExemptionReason: z.string().optional(),
  taxRate: z.number().optional(), // Custom tax rate if applicable
  
  // Metadata
  notes: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  isActive: z.boolean().default(true),
});

export type BillingAddress = z.infer<typeof BillingAddressSchema>;
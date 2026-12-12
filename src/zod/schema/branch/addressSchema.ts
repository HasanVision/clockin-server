import { z } from 'zod';

// Address schema
export const BranchAddressSchema = z.object({
  id: z.string(),
  name: z.string(),
  houseNumber: z.string().optional().nullable(),
  street: z.string(),
  neighbourhood: z.string().optional().nullable(),
  stateDistrict: z.string().optional().nullable(),
  quarter: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  state: z.string().optional().nullable(),
  postalCode: z.string().optional().nullable(),
  country: z.string(),
  isoCode: z.string(),
  lat: z.number(),
  lon: z.number(),

  isPrimary: z.boolean().default(true),
  isVerified: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
  branchId: z.string().optional().nullable(),
});

// For creating addresses (omit id, createdAt, updatedAt)
export const CreateAddressSchema = BranchAddressSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// For updating addresses (make all fields optional except id)
export const UpdateAddressSchema = CreateAddressSchema.partial().extend({
  id: z.string(),
});

// Response schema (if you need it for API responses)
export const BranchAddressResponseSchema = z.object({
  success: z.boolean(),
  data: BranchAddressSchema,
  message: z.string(),
});

// TypeScript types
export type BranchAddress = z.infer<typeof BranchAddressSchema>;
export type CreateBranchAddress = z.infer<typeof CreateAddressSchema>;
export type UpdateBranchAddress = z.infer<typeof UpdateAddressSchema>;
export type BranchAddressResponse = z.infer<typeof BranchAddressResponseSchema>;

// Optional: Validation messages
export const AddressValidationMessages = {
  name: 'Address name is required',
  street: 'Street is required',
  country: 'Country is required',
  lat: 'Latitude is required',
  lon: 'Longitude is required',
};

// Simplified schema for address forms
export const AddressFormSchema = z.object({
  name: z.string().min(1, 'Address name is required'),
  houseNumber: z.string().optional().nullable(),
  street: z.string().min(1, 'Street is required'),
  neighbourhood: z.string().optional().nullable(),
  stateDistrict: z.string().optional().nullable(),
  quarter: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  state: z.string().optional().nullable(),
  postalCode: z.string().optional().nullable(),
  country: z.string().min(1, 'Country is required'),
  isoCode: z.string().optional().nullable(),
  lat: z.number(),
  lon: z.number(),

  isPrimary: z.boolean().default(true),
  isVerified: z.boolean().default(false),
  branchId: z.string().optional().nullable(),
});

export type AddressForm = z.infer<typeof AddressFormSchema>;

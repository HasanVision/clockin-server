import { z } from 'zod';
import { EmploymentTypeEnum } from '../employee.schema';

export const updateEmploymentTypeSchema = z
  .object({
    employmentType: EmploymentTypeEnum,
    startOn: z.coerce.date(),
    endBy: z.coerce
      .date()
      .optional()
      .refine(
        (date) => !date || date >= new Date('1900-01-01'),
        'End date cannot be before 1900'
      ),
    reason: z
      .string()
      .max(500, 'Reason cannot exceed 500 characters')
      .optional()
      .nullable(),
    notes: z
      .string()
      .max(1000, 'Notes cannot exceed 1000 characters')
      .optional()
      .nullable(),
  })
  .refine((data) => data.employmentType !== 'INTERNSHIP' || data.endBy, {
    message: 'INTERNSHIP must have an end date',
    path: ['endBy'],
  });

export type UpdateEmploymentTypeInput = z.infer<
  typeof updateEmploymentTypeSchema
>;

const employmentTypeData = z.object({
  id: z.string(),
  employmentType: EmploymentTypeEnum,
  startOn: z.date(),
  endBy: z.date().nullable(),
  reason: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

const employeementTypeHistory = z.object({
  id: z.string(),
  employeeId: z.string(),
  changedById: z.string(),
  oldType: EmploymentTypeEnum,
  newType: EmploymentTypeEnum,
  changedAt: z.date(),
  reason: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const employmentTypeDataResponseSchema = z.object({
  success: z.boolean().nullable(),
  data: z
    .object({
      employmentTypeData,
      employeementTypeHistory,
    })
    .nullable(),
  message: z.string(),
});

export type EmploymentTypeDataResponse = z.infer<
  typeof employmentTypeDataResponseSchema
>;

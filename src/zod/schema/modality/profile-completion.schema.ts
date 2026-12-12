// profile-completion.schema.ts
import { z } from 'zod';

export const ProfileCompletionSectionSchema = z.object({
  completed: z.boolean(),
  progress: z.number().min(0).max(100),
});

export const MissingFieldSchema = z.object({
  section: z.string(),
  fields: z.array(z.string()),
});

export const ProfileCompletionSchema = z.object({
  overallProgress: z.number().min(0).max(100),
  completedSteps: z.number(),
  totalSteps: z.number(),
  sections: z.object({
    employmentStatus: ProfileCompletionSectionSchema,
    employmentType: ProfileCompletionSectionSchema,
    shiftTemplate: ProfileCompletionSectionSchema,
    payInformation: ProfileCompletionSectionSchema,
    payPeriods: ProfileCompletionSectionSchema,
  }),
  missingFields: z.array(MissingFieldSchema),
  nextSteps: z.array(z.string()),
  isProfileComplete: z.boolean(),
});

export const CompletionBreakdownSchema = z.object({
  overallProgress: z.number().min(0).max(100),
  isComplete: z.boolean(),
  sectionProgress: z.array(
    z.object({
      section: z.string(),
      progress: z.number().min(0).max(100),
      completed: z.boolean(),
    })
  ),
  nextSteps: z.array(z.string()),
  missingFields: z.array(MissingFieldSchema),
  priority: z.string(),
});

export const ProfileCompletionResponseSchema = z.object({
  success: z.boolean(),
  data: ProfileCompletionSchema,
});

export const CompletionBreakdownResponseSchema = z.object({
  success: z.boolean(),
  data: CompletionBreakdownSchema,
});

// Export types
export type ProfileCompletion = z.infer<typeof ProfileCompletionSchema>;
export type ProfileCompletionSection = z.infer<
  typeof ProfileCompletionSectionSchema
>;
export type MissingField = z.infer<typeof MissingFieldSchema>;
export type CompletionBreakdown = z.infer<typeof CompletionBreakdownSchema>;
export type ProfileCompletionResponse = z.infer<
  typeof ProfileCompletionResponseSchema
>;
export type CompletionBreakdownResponse = z.infer<
  typeof CompletionBreakdownResponseSchema
>;

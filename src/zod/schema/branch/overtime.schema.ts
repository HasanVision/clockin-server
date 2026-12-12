import { z } from 'zod';

export const OvertimeRuleSchema = z.object({
  id: z.string().cuid(),
  branchId: z.string().cuid(),
  weeklyThresholdHours: z.number(),
  dailyThresholdHours: z.number(),
  doubleTimeDailyHours: z.number(),
  overtimeMultiplier: z.number(),
  holidayMultiplier: z.number(),

  doubleTimeMultiplier: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type OvertimeRule = z.infer<typeof OvertimeRuleSchema>;

export const UpdateOvertimeRuleSchema = OvertimeRuleSchema.omit({
  id: true,
  branchId: true,
  createdAt: true,
  updatedAt: true,
}).partial({
  weeklyThresholdHours: true,
  dailyThresholdHours: true,
  doubleTimeDailyHours: true,
  holidayMultiplier: true,
  overtimeMultiplier: true,
  doubleTimeMultiplier: true,
});

export const OvertimeRuleResponseSchema = z.object({
  success: z.boolean(),
  data: OvertimeRuleSchema,
  message: z.string(),
});

export type UpdateOvertimeRuleInput = z.infer<typeof UpdateOvertimeRuleSchema>;
export type OvertimeRuleResponse = z.infer<typeof OvertimeRuleResponseSchema>;

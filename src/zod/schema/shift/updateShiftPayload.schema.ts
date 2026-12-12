import { z } from 'zod';

const DateLikeSchema = z.union([z.string().datetime(), z.date()]);

const BreakUpdateInputSchema = z.object({
  id: z.string(),
  shiftDayTemplateId: z.string(),
  name: z.string(),
  startTime: DateLikeSchema,
  endTime: DateLikeSchema,
   isEndNextDay: z.boolean().optional()
});

const DayUpdateInputSchema = z.object({
  id: z.string(),
  shiftTemplateId: z.string(),
  weekdayId: z.string(),
  startTime: DateLikeSchema,
  endTime: DateLikeSchema,
   isEndNextDay: z.boolean().optional(),
  shiftTemplateBreaks: z.array(BreakUpdateInputSchema),
  isDeleted: z.boolean().optional(),
  isNew: z.boolean().optional(),
});

const ShiftTemplateInputSchema = z.object({
  id: z.string(),
  shiftName: z.string(),
  description: z.string(),
  shiftTemplatedays: z.array(DayUpdateInputSchema),
});

type ShiftTemplateUpdate = z.infer<typeof ShiftTemplateInputSchema>;
type BreakUpdateInput = z.infer<typeof BreakUpdateInputSchema>;
type DayUpdateInput = z.infer<typeof DayUpdateInputSchema>;

export {
  ShiftTemplateInputSchema,
  BreakUpdateInputSchema,
  DayUpdateInputSchema,
};

export type { ShiftTemplateUpdate, BreakUpdateInput, DayUpdateInput };
import { z } from 'zod';
import { CompensationCycleEnum } from '../employee/employee.schema';
import { WageSystemEnum } from '../employee/employee-details/compensation.schema';

export const BranchPayScheduleSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  compensationCycle: CompensationCycleEnum,
  // ISO strings when sent over the wire
  createdAt: z.string().datetime(),
  customPattern: z.string().nullable(), // 👈 allow string or null
  description: z.string(),
  frequency: z.number().int().positive(),
  name: z.string(),
  wageSystem: WageSystemEnum,
  paymentDay: z.number().int().nullable(), // 👈 allow number or null
  updatedAt: z.string().datetime(),
});

export type BranchPayScheduleItem = z.infer<typeof BranchPayScheduleSchema>;
export type BranchPaySchedule = BranchPayScheduleItem;

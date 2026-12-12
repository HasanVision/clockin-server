import { z } from 'zod';
import {  RoleEnum } from '../../zod/base.schema';

export const AttendanceActionSchema = z.object({
  id: z.string(),
  employeeId: z.string(),
  shiftTemplateDayId: z.string(),
  note: z.string().nullable().optional(),
  managerNote: z.string().nullable(),
  estimatedArrivalTime: z.union([z.string().datetime(), z.date()]).nullable(),
  acknowledgedAt: z.union([z.string().datetime(), z.date()]).nullable(),
  acknowledgedBy: z.string().nullable(),
  acknowledgementStatus: z.string(),
  attendanceAction: z.string(),
  createdAt: z.union([z.string().datetime(), z.date()]),
});

export const ScheduledShiftSchema = z.object({
  id: z.string(),
  weekdayId: z.string(),
  weekdayName: z.string(),
  scheduledStart: z.union([z.string().datetime(), z.date()]),
  scheduledEnd: z.union([z.string().datetime(), z.date()]),
});

export const ActualBreakSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  breakTemplateId: z.string().nullable(),
  scheduledStartBreak: z.union([z.string().datetime(), z.date()]).nullable(),
  scheduledEndBreak: z.union([z.string().datetime(), z.date()]).nullable(),
  startBreakTime: z.union([z.string().datetime(), z.date()]),
  endBreakTime: z.union([z.string().datetime(), z.date()]).nullable(),
  progressStatus: z.enum(['in_progress', 'completed']),
  breakName: z.string(),
  createdAt: z.union([z.string().datetime(), z.date()]),
  updatedAt: z.union([z.string().datetime(), z.date()]),
  breakNote: z.string().nullable(),
  timezone: z.string(),
});

// New: Break Dispute Schema
export const ShiftEditBreakDisputeSchema = z.object({
  id: z.string(),
  breakId: z.string(),
  disputedStart: z.union([z.string().datetime(), z.date()]).nullable(),
  disputedEnd: z.union([z.string().datetime(), z.date()]).nullable(),
  originalStart: z.union([z.string().datetime(), z.date()]).nullable(),
  originalEnd: z.union([z.string().datetime(), z.date()]).nullable(),
  editStatus: z.enum(['PENDING', 'APPROVED', 'REJECTED', 'AUTO_APPLIED']),
  createdAt: z.union([z.string().datetime(), z.date()]),
});

// New: Shift Edit Request Schema
export const ShiftEditRequestSchema = z.object({
  id: z.string(),
  reason: z.string().nullable(),
  editStatus: z.enum(['PENDING', 'APPROVED', 'REJECTED', 'AUTO_APPLIED']),
  createdAt: z.union([z.string().datetime(), z.date()]),
  initiatedByType: z.enum(['EMPLOYEE', 'MANAGER', 'SELF_EMPLOYED']),
  initiatedBy: z.string(), // profileId
  disputedShiftStartTime: z.union([z.string().datetime(), z.date()]).nullable(),
  disputedShiftEndTime: z.union([z.string().datetime(), z.date()]).nullable(),
  originalShiftStartTime: z.union([z.string().datetime(), z.date()]).nullable(),
  originalShiftEndTime: z.union([z.string().datetime(), z.date()]).nullable(),
  resolutionNote: z.string().nullable(),
  resolvedAt: z.union([z.string().datetime(), z.date()]).nullable(),
  resolvedBy: z.string().nullable(),
  breakDisputes: z.array(ShiftEditBreakDisputeSchema).default([]),
});

// New: Active Break Schema for todayStatus
export const ActiveBreakSchema = z.object({
  id: z.string(),
  breakName: z.string(),
  progressStatus: z.enum(['in_progress', 'completed']),
  startBreakTime: z.union([z.string().datetime(), z.date()]),
  endBreakTime: z.union([z.string().datetime(), z.date()]).nullable(),
});

// Updated EmployeeShiftSchema with pending edit requests
export const EmployeeShiftSchema = z.object({
  id: z.string(),
  status: z.string(),
  shiftType: z.string(),
  timezone: z.string().optional(),
  shiftTemplateDayId: z.string().nullable(),
  scheduledStartShift: z.union([z.string().datetime(), z.date()]),
  scheduledEndShift: z.union([z.string().datetime(), z.date()]),
  actualStartTime: z.union([z.string().datetime(), z.date()]).nullable(),
  actualEndTime: z.union([z.string().datetime(), z.date()]).nullable(),
  actualBreaks: z.array(ActualBreakSchema).optional().default([]),
  pendingEditRequests: z.array(ShiftEditRequestSchema).default([]),
  pendingEditRequestsCount: z.number().default(0),
});

// Updated TodayStatusSchema with activeBreak
export const TodayStatusSchema = z.object({
  workStatus: z.enum([
    'in_active',
    'working_now',
    'on_break',
    'completed',
    'scheduled_today',
    'late_reported',
    'absent_reported',
    'no_show',
    'no_shift_today',
  ]),
  statusLabel: z.string(),
  statusSeverity: z.enum(['success', 'warning', 'danger', 'neutral']),
  isWorkingNow: z.boolean(),
  isLate: z.boolean(),
  lateByMinutes: z.number(),
  isNoShow: z.boolean(),
  isOnBreak: z.boolean(),
  missedByMinutes: z.number(),
  hasPendingAction: z.boolean(),
  attendanceActionCount: z.number(),
  attendanceActions: z.array(AttendanceActionSchema),
  scheduledShift: ScheduledShiftSchema.nullable(),
  shift: EmployeeShiftSchema.nullable(),
  activeBreak: ActiveBreakSchema.nullable(),
});

export const EmployeeListItemSchema = z.object({
  id: z.string(),
  createdAt: z.union([z.string().datetime(), z.date()]),
  branch: z.object({
    id: z.string(),
    name: z.string(),
    code: z.string().nullable(),
  }),
  profile: z.object({
    id: z.string(),
    profileName: z.string(),
    profileRole: RoleEnum,
    profileStatus: z.enum(['ACTIVE', 'INACTIVE']).optional(),
    createdAt: z.union([z.string().datetime(), z.date()]),
  }),
  todayStatus: TodayStatusSchema,
});

// Updated EmployeesListSummarySchema
export const EmployeesListSummarySchema = z.object({
  branchCount: z.number(),
  employeeCount: z.number(),
  workingNowCount: z.number(),
  lateCount: z.number(),
  onBreakCount: z.number(),
  noShowCount: z.number(),
  pendingActionCount: z.number(),
  attendanceActionCount: z.number(),
  pendingShiftEditRequestsCount: z.number().optional().default(0),
});

// Branch Info Schema
export const BranchInfoSchema = z.object({
  timezone: z.string(),
  currentTimeUtc: z.string(),
  branchCurrentTime: z.string(),
  branchDayName: z.string(),
  utcStartOfDay: z.string(),
  utcEndOfDay: z.string(),
});

// Updated EmployeesListResponseSchema
export const EmployeesListResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  summary: EmployeesListSummarySchema,
  data: z.array(EmployeeListItemSchema),
  branchInfo: BranchInfoSchema.optional(),
});

// Export types
export type ActualBreakItem = z.infer<typeof ActualBreakSchema>;
export type AttendanceActionItem = z.infer<typeof AttendanceActionSchema>;
export type ScheduledShiftItem = z.infer<typeof ScheduledShiftSchema>;
export type EmployeeShiftItem = z.infer<typeof EmployeeShiftSchema>;
export type TodayStatus = z.infer<typeof TodayStatusSchema>;
export type EmployeeListItem = z.infer<typeof EmployeeListItemSchema>;
export type EmployeesListSummary = z.infer<typeof EmployeesListSummarySchema>;
export type EmployeesListResponse = z.infer<typeof EmployeesListResponseSchema>;
export type ShiftEditBreakDispute = z.infer<typeof ShiftEditBreakDisputeSchema>;
export type ShiftEditRequest = z.infer<typeof ShiftEditRequestSchema>;
export type ActiveBreak = z.infer<typeof ActiveBreakSchema>;
export type BranchInfo = z.infer<typeof BranchInfoSchema>;
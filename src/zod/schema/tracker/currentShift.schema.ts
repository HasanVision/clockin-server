import { WageSystemEnum } from '../employee/employee-details/compensation.schema';
import { z } from 'zod';

// ============================================
// Location Enums and Schemas
// ============================================

const ActualShiftActionTypeEnum = z.enum([
  'CLOCK_IN',
  'CLOCK_OUT', 
  'BREAK_START',
  'BREAK_END'
]);

type ActualShiftActionType = z.infer<typeof ActualShiftActionTypeEnum>;

const ActualShiftLocationSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  lat: z.number().nullable().optional(),
  lon: z.number().nullable().optional(),
  deviceType: z.string().nullable().optional(),
  actionType: ActualShiftActionTypeEnum,
  accuracy: z.number().nullable().optional(),
  timestamp: z.string().datetime(),
  createdAt: z.string().datetime(),
});

// ============================================
// Base Schemas
// ============================================

const ActualShiftSchema = z.object({
  id: z.string(),
  shiftTemplateDayId: z.string().nullable().optional(),
  isTemplateBased: z.boolean(),
  startTime: z.string().datetime(),
  scheduledStartShift: z.string().datetime().nullable(),
  scheduledEndShift: z.string().datetime().nullable(),
  nameOther: z.string().nullable(),
  endTime: z.string().datetime().nullable(),
  shiftNote: z.string().nullable(),
  status: z.enum(['in_progress', 'completed']),
  shiftType: z.enum(['regular', 'overtime', 'emergency']),
  profileId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  // Optional: include locations if needed
  locations: z.array(ActualShiftLocationSchema).optional(),
});

const ActualBreakSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  breakTemplateId: z.string().nullable(),
  startBreakTime: z.string().datetime().nullable(),
  scheduledEndBreak: z.string().datetime().nullable(),
  endBreakTime: z.string().datetime().nullable(),
  progressStatus: z.enum(['in_progress', 'completed']),
  breakNote: z.string().nullable(),
  breakName: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// ============================================
// Request/Response Schemas
// ============================================

const StartShiftRequestSchema = z.object({
  startTime: z.string().datetime(),
  shiftTemplateId: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  nameOther: z.string().nullable().optional(),
  location: z.object({
    lat: z.number(),
    lon: z.number(),
    accuracy: z.number().optional(),
    deviceType: z.string().optional(),
    actionType: ActualShiftActionTypeEnum,
  }).optional(),
});

const EndShiftRequestSchema = z.object({
  shiftId: z.string(),
  endTime: z.string().datetime(),
  note: z.string().nullable().optional(),
  reason: z.string().nullable().optional(),
  location: z.object({
    lat: z.number(),
    lon: z.number(),
    accuracy: z.number().optional(),
    deviceType: z.string().optional(),
    actionType: ActualShiftActionTypeEnum.default('CLOCK_OUT'),
  }).optional(),
});

const StartBreakRequestSchema = z.object({
  shiftId: z.string(),
  breakTemplateId: z.string().nullable().optional(),
  startBreakTime: z.string().datetime(),
  note: z.string().nullable().optional(),
  location: z.object({
    lat: z.number(),
    lon: z.number(),
    accuracy: z.number().optional(),
    deviceType: z.string().optional(),
    actionType: ActualShiftActionTypeEnum.default('BREAK_START'),
  }).optional(),
});

const EndBreakRequestSchema = z.object({
  breakId: z.string(),
  endBreakTime: z.string().datetime(),
  note: z.string().nullable().optional(),
  location: z.object({
    lat: z.number(),
    lon: z.number(),
    accuracy: z.number().optional(),
    deviceType: z.string().optional(),
    actionType: ActualShiftActionTypeEnum.default('BREAK_END'),
  }).optional(),
});

// ============================================
// Response Schemas
// ============================================

const CurrentWorkStatusResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    shift: ActualShiftSchema.nullable(),
    break: ActualBreakSchema.nullable(),
    profileWageSystem: WageSystemEnum.nullable().optional(),
  }),
});

// Extended response with location history
const ShiftWithLocationsResponseSchema = ActualShiftSchema.extend({
  locations: z.array(ActualShiftLocationSchema),
});

// Location history response
const ShiftLocationHistoryResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    shiftId: z.string(),
    locations: z.array(ActualShiftLocationSchema),
    summary: z.object({
      totalLocations: z.number(),
      clockInLocation: ActualShiftLocationSchema.nullable(),
      clockOutLocation: ActualShiftLocationSchema.nullable(),
      breakLocations: z.array(ActualShiftLocationSchema),
    }),
  }),
});

// ============================================
// TypeScript Types
// ============================================

type ActualShift = z.infer<typeof ActualShiftSchema>;
type ActualBreak = z.infer<typeof ActualBreakSchema>;
type ActualShiftLocation = z.infer<typeof ActualShiftLocationSchema>;
type CurrentWorkStatusResponse = z.infer<typeof CurrentWorkStatusResponseSchema>;
type StartShiftRequest = z.infer<typeof StartShiftRequestSchema>;
type EndShiftRequest = z.infer<typeof EndShiftRequestSchema>;
type StartBreakRequest = z.infer<typeof StartBreakRequestSchema>;
type EndBreakRequest = z.infer<typeof EndBreakRequestSchema>;
type ShiftWithLocationsResponse = z.infer<typeof ShiftWithLocationsResponseSchema>;
type ShiftLocationHistoryResponse = z.infer<typeof ShiftLocationHistoryResponseSchema>;

// ============================================
// Validation Functions
// ============================================

function validateCurrentShiftResponse(data: unknown): CurrentWorkStatusResponse {
  return CurrentWorkStatusResponseSchema.parse(data);
}

function validateStartShiftRequest(data: unknown): StartShiftRequest {
  return StartShiftRequestSchema.parse(data);
}

function validateEndShiftRequest(data: unknown): EndShiftRequest {
  return EndShiftRequestSchema.parse(data);
}

function validateStartBreakRequest(data: unknown): StartBreakRequest {
  return StartBreakRequestSchema.parse(data);
}

function validateEndBreakRequest(data: unknown): EndBreakRequest {
  return EndBreakRequestSchema.parse(data);
}

function validateShiftLocation(data: unknown): ActualShiftLocation {
  return ActualShiftLocationSchema.parse(data);
}

// ============================================
// Exports
// ============================================

export {
  // Enums
  ActualShiftActionTypeEnum,
  // Schemas
  ActualShiftSchema,
  ActualBreakSchema,
  ActualShiftLocationSchema,
  CurrentWorkStatusResponseSchema,
  StartShiftRequestSchema,
  EndShiftRequestSchema,
  StartBreakRequestSchema,
  EndBreakRequestSchema,
  ShiftWithLocationsResponseSchema,
  ShiftLocationHistoryResponseSchema,
  // Types
  type ActualShift,
  type ActualBreak,
  type ActualShiftLocation,
  type ActualShiftActionType,
  type CurrentWorkStatusResponse,
  type StartShiftRequest,
  type EndShiftRequest,
  type StartBreakRequest,
  type EndBreakRequest,
  type ShiftWithLocationsResponse,
  type ShiftLocationHistoryResponse,
  // Validation Functions
  validateCurrentShiftResponse,
  validateStartShiftRequest,
  validateEndShiftRequest,
  validateStartBreakRequest,
  validateEndBreakRequest,
  validateShiftLocation,
};
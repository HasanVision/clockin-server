import { BusinessSchema } from "../../../zod/base.schema";
import { z } from "zod";

// ============ Enums ============
export const BranchStatusEnum = z.enum([
  "ACTIVE",
  "INACTIVE",
  "MAINTENANCE",
  "ARCHIVED",
  "CLOSED",
]);
export type BranchStatus = z.infer<typeof BranchStatusEnum>;

export const BranchManagerStatusEnum = z.enum([
  "ACTIVE",
  "ON_LEAVE",
  "PENDING_SETUP",
  "INVITATION_SENT",
  "DEACTIVATED",
  "TERMINATED",
  "PROBATION",
]);
export type BranchManagerStatus = z.infer<typeof BranchManagerStatusEnum>;

export const WageSystemEnum = z.enum(["HOURLY", "SALARY"]);
export type WageSystem = z.infer<typeof WageSystemEnum>;

export const CompensationCycleEnum = z.enum([
  "WEEKLY",
  "BIWEEKLY",
  "MONTHLY",
  "CUSTOM",
]);
export type CompensationCycle = z.infer<typeof CompensationCycleEnum>;

// export const HolidayTypeEnum = z.enum(['National holiday', 'Observance', 'Local holiday', 'Seasonal', 'Religious']);
// export type HolidayType = z.infer<typeof HolidayTypeEnum>;

// ============ Address Schema ============
export const AddressSchema = z.object({
  id: z.string(),
  name: z.string(),
  houseNumber: z.string().nullable(),
  street: z.string(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  country: z.string(),
  postalCode: z.string().nullable(),
  isoCode: z.string().nullable(),
  neighbourhood: z.string().nullable(),
  stateDistrict: z.string().nullable(),
  quarter: z.string().nullable(),

  lat: z.number(),
  lon: z.number(),
  isPrimary: z.boolean(),
  isVerified: z.boolean(),
  osmId: z.number().nullable(),
  osmType: z.string().nullable(),
  placeId: z.number().nullable(),
  placeRank: z.number().nullable(),
  importance: z.number().nullable(),
  bboxSouth: z.number().nullable(),
  bboxNorth: z.number().nullable(),
  bboxWest: z.number().nullable(),
  bboxEast: z.number().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  branchId: z.string().nullable(),
});

export type BranchAddress = z.infer<typeof AddressSchema>;

// ============ Branch Basic Schema ============

export const CurrencySchema = z.object({
  id: z.string(),
  code: z.string(),
  symbol: z.string(),
  name: z.string(),
  precision: z.number(),
  locale: z.string(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Currency = z.infer<typeof CurrencySchema>;

// Country schema with nested currency
export const CountrySchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  currencyCode: z.string(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  currency: CurrencySchema,
});
export type Country = z.infer<typeof CountrySchema>;

export const TimezoneSchema = z.object({
  name: z.string(),
  // Add more timezone fields if needed
  // id: z.string().optional(),
  // offset: z.string().optional(),
});
export type Timezone = z.infer<typeof TimezoneSchema>;
export const BranchBasicSchema = z.object({
  id: z.string(),
  name: z.string(),
  branchCode: z.string().nullable(),
  description: z.string().nullable(),
  isPrimary: z.boolean(),
  businessId: z.string(),
  business: BusinessSchema,
  phone: z.string().nullable(),
  email: z.string().nullable(),
  website: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  businessHours: z.any().nullable(),
  taxId: z.string().nullable(),
  registrationNumber: z.string().nullable(),
  status: BranchStatusEnum,
  timezoneId: z.string().nullable().optional(),
  timezone: TimezoneSchema.nullable().optional(),
  countryCode: z.string().nullable().optional(),
});

export type BranchBasic = z.infer<typeof BranchBasicSchema>;

// ============ Branch Manager Schema ============
export const BranchManagerSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  profileId: z.string(),
  assignedAt: z.date(),
  isOwner: z.boolean(),
  managerStatus: BranchManagerStatusEnum,
  isSelfEmployed: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  canceledOn: z.date().nullable(),
});

export type BranchManager = z.infer<typeof BranchManagerSchema>;

// ============ Weekday Schema ============
export const WeekdaySchema = z.object({
  id: z.string(),
  name: z.string(),
  order: z.number().optional(),
});

export type Weekday = z.infer<typeof WeekdaySchema>;

// ============ Branch Weekend Schema ============
export const BranchWeekendSchema = z.object({
  id: z.string(),
  weekDayId: z.string(),
  dayName: z.string(),
  isWeekend: z.boolean(),
  branchId: z.string(),
});

export type BranchWeekend = z.infer<typeof BranchWeekendSchema>;

// ============ Holiday Schema ============

export const HolidaySchema = z.object({
  id: z.string(),
  date: z.date(),
  name: z.string(),
  country: z.string(),
  province: z.string().nullable(),
  description: z.string().nullable(),
  holidayType: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  isActive: z.boolean(),
});

export type Holiday = z.infer<typeof HolidaySchema>;

// ============ Country Holiday with Association Status ============
export const CountryHolidayWithStatusSchema = HolidaySchema.extend({
  isAssociated: z.boolean(),
  branchHolidayId: z.string().nullable(),
  associatedAt: z.date().nullable(),
});

export type CountryHolidayWithStatus = z.infer<
  typeof CountryHolidayWithStatusSchema
>;

// ============ Manual Branch Holiday ============
export const BranchManualHolidaySchema = z.object({
  id: z.string(),
  date: z.date(),
  name: z.string(),
  isManual: z.boolean(),
  createdAt: z.date(),
});

export type BranchManualHoliday = z.infer<typeof BranchManualHolidaySchema>;

// ============ Combined Holiday (matches your actual data structure) ============
export const CombinedHolidaySchema = z.object({
  id: z.string(),
  date: z.date(),
  name: z.string(),
  type: z.enum(["country", "manual"]),
  country: z.string(),
  province: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  holidayType: z.string().nullable().optional(),
  isAssociated: z.boolean(),
  branchHolidayId: z.string().nullable(),
});

export type CombinedHoliday = z.infer<typeof CombinedHolidaySchema>;

// ============ Complete Branch Holidays Response (matches your data structure) ============
export const BranchHolidaysResponseSchema = z.object({
  country: z.string(),
  year: z.number().optional(),
  countryHolidays: z.array(CountryHolidayWithStatusSchema),
  branchManualHolidays: z.array(BranchManualHolidaySchema),
  branchAssociatedHolidays: z.array(CombinedHolidaySchema),
  allHolidays: z.array(CombinedHolidaySchema),
});

export type BranchHolidaysResponse = z.infer<
  typeof BranchHolidaysResponseSchema
>;
// ============ Branch Holiday Schema ============
export const BranchHolidaySchema = z.object({
  id: z.string(),
  branchId: z.string(),
  holidayId: z.string().nullable(),
  date: z.date(),
  name: z.string(),
  createdAt: z.date(),
  updateAt: z.date(),
  isActive: z.boolean(),
});

export type BranchHoliday = z.infer<typeof BranchHolidaySchema>;

// ============ Overtime Rule Schema ============
export const OvertimeRuleSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  isActive: z.boolean(),
  weeklyThresholdHours: z.number(),
  dailyThresholdHours: z.number(),
  doubleTimeDailyHours: z.number(),
  overtimeMultiplier: z.number(),
  doubleTimeMultiplier: z.number(),
  holidayMultiplier: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type OvertimeRule = z.infer<typeof OvertimeRuleSchema>;

// ============ Pay Schedule Schema ============
export const PayScheduleSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  wageSystem: WageSystemEnum,
  compensationCycle: CompensationCycleEnum,
  frequency: z.number(),
  paymentDay: z.number().nullable(),
  customPattern: z.string().nullable(),
  branchId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type PaySchedule = z.infer<typeof PayScheduleSchema>;

const ProfileWithRoleSchema = z.object({
  id: z.string(),

  profileName: z.string(),

  profileRole: z.string(),

  profileStatus: z.enum(["ACTIVE", "INACTIVE"]),
});

const EmployeeSchema = z.object({
  profileWithRole: ProfileWithRoleSchema,
});
// ============ Manager Schema ============
const ManagerSchema = z.object({
  id: z.string(),

  branchId: z.string(),

  profileId: z.string(),

  assignedAt: z.string(),

  isOwner: z.boolean(),

  managerStatus: z.string(),

  isSelfEmployed: z.boolean(),

  createdAt: z.string(),

  updatedAt: z.string(),

  canceledOn: z.string().nullable(),
});
// ============ Current Manager Schema ============
const CurrentManagerSchema = z.object({
  id: z.string(),

  assignedAt: z.string(),

  isOwner: z.boolean(),

  managerStatus: z.string(),

  profile: ProfileWithRoleSchema,
});

export type CurrentManager = z.infer<typeof CurrentManagerSchema>;
// ============ Employee Schema ============

// ============ Main Response Schema ============
export const BranchMembersResponseSchema = z.object({
  branchOwner: ManagerSchema.nullable(),
  currentManagers: z.array(CurrentManagerSchema),
  employees: z.array(EmployeeSchema),
});

export type BranchMembersResponse = z.infer<typeof BranchMembersResponseSchema>;

// ============ Complete Branch Data Response Schema ============
export const BranchDataResponseSchema = z.object({
  branchBasic: BranchBasicSchema,
  branchAddress: AddressSchema,
  branchManagers: z.array(BranchManagerSchema),
  branchWeekends: z.array(BranchWeekendSchema),
  branchHoliday: BranchHolidaysResponseSchema,
  branchOvertimeRules: z.array(OvertimeRuleSchema),
  branchPaySchedule: z.array(PayScheduleSchema),
  branchManagersAndEmployees: BranchMembersResponseSchema,
});

export type BranchDataResponse = z.infer<typeof BranchDataResponseSchema>;

// ============ Branch List Item Schema ============
export const BranchListItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  branchCode: z.string().nullable(),
  isPrimary: z.boolean(),
  status: BranchStatusEnum,

  employeeCount: z.number().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BranchListItem = z.infer<typeof BranchListItemSchema>;

// ============ Branch List API Response ============
export const BranchListApiResponseSchema = z.object({
  data: z.array(BranchListItemSchema),
});

export type BranchListApiResponse = z.infer<typeof BranchListApiResponseSchema>;

// ============ Branch Employee Profile Response ============
export const BranchEmployeeProfileSchema = z.object({
  id: z.string(),
  profileName: z.string(),
  email: z.string().email(),
  avatar: z.string().nullable(),
});

export const BranchEmployeeResponseSchema = z.object({
  id: z.string(),
  employeeCode: z.string().nullable(),
  profile: BranchEmployeeProfileSchema,
  employmentStatus: z.string(),
  joinedAt: z.date(),
  isActive: z.boolean(),
});

export const BranchEmployeeProfileResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    employees: z.array(BranchEmployeeResponseSchema),
    currentManagers: z.array(BranchManagerSchema),
    branchOwner: BranchManagerSchema.nullable(),
  }),
});

export type BranchEmployeeProfileResponse = z.infer<
  typeof BranchEmployeeProfileResponseSchema
>;

// ============ Overtime Rule Response ============
export const OvertimeRuleResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: OvertimeRuleSchema,
});

export type OvertimeRuleResponse = z.infer<typeof OvertimeRuleResponseSchema>;

// ============ Update Overtime Rule Input ============
export const UpdateOvertimeRuleInputSchema = z.object({
  weeklyThresholdHours: z.number().optional(),
  dailyThresholdHours: z.number().optional(),
  doubleTimeDailyHours: z.number().optional(),
  overtimeMultiplier: z.number().optional(),
  doubleTimeMultiplier: z.number().optional(),
  holidayMultiplier: z.number().optional(),
  isActive: z.boolean().optional(),
});

export type UpdateOvertimeRuleInput = z.infer<
  typeof UpdateOvertimeRuleInputSchema
>;

// ============ Branch Pay Schedule Item ============
export const BranchPayScheduleItemSchema = PayScheduleSchema;
export type BranchPayScheduleItem = z.infer<typeof BranchPayScheduleItemSchema>;

// ============ Branch Holiday Array ============
export const BranchHolidayArraySchema = z.array(BranchHolidaySchema);
export type BranchHolidayArray = z.infer<typeof BranchHolidayArraySchema>;

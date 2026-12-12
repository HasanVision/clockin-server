// excel.types.ts
export interface ExcelPayrollData {
  employee: {
    name: string;        // Full name (first + last)
    firstName?: string;  // Optional first name
    lastName?: string;   // Optional last name
    id: string;
  };
  payPeriod: {
    startDate: string;
    endDate: string;
  };
  shifts: ExcelShiftRow[];
  summary: ExcelSummaryData;
  currency: string;
  insights?: any;
  calculationBreakdown?: any;
   timezone?: {                    // ✅ Add timezone info
    branchTimezone: string;
    branchCurrentTime: string;
  };
}

export interface ExcelShiftRow {
  startTime: string;
  endTime: string | null;
  shiftType: string;
  grossShiftDurationMinutes: number;
  netShiftDurationHours: number;
  regularHours: number;
  overtimeHours: number;
  doubleTimeHours: number;
  earnings: number;
  overtimeEarnings: number;
  totalEarnings: number;
  timelinessScore: number;
  ISOWeekNumber: number;
  isHoliday: boolean;
  timezone?: string;
  breakCount?: number;
  shiftTotalbreakDurationMinutes?: number;
  minLate?: number;
  minEarly?: number;
  onTimeArrived?: boolean;
  onTimeLeft?: boolean;
  status?: string;
}

export interface ExcelSummaryData {
  totalShifts: number;
  holidayShifts: number;
  totalHolidayHours: number;
  totalHolidayEarnings: number;
  totalBreakCount: number;
  totalBreakDurationHours: number;
  totalGrossDurationHours: number;
  totalNetDurationHours: number;
  totalMinutesLate: number;
  totalMinutesEarly: number;
  totalRegularHours: number;
  totalOvertimeHours: number;
  totalDoubleTimeHours: number;
  totalRegularEarnings: number;
  totalOvertimeEarnings: number;
  totalEarnings: number;
  onTimeArrivalCount: number;
  onTimeDepartureCount: number;
  totalPremiumHours: number;
  onTimeArrivalRate: number;
  onTimeDepartureRate: number;
  averageTimelinessScore: number;
  weeklyBreakdown: WeeklyBreakdown[];
}

export interface WeeklyBreakdown {
  weekNumber: number;
  totalHours: number;
  totalRegularHours: number;
  totalOvertimeHours: number;
  totalDoubleTimeHours: number;
  totalPremiumHours: number;
  shiftCount: number;
}
// import { adjustForNonBusinessDay } from './dateAdjustments';
// import { getLastDayOfMonth, normalizeToMidnight, normalizeToEndOfDay } from './dateNormalization';

// export interface PayPeriod {
//   startsOn: Date;      // Start of period (00:00:00)
//   endsOn: Date;        // End of period (23:59:59.999)
//   // scheduledDate: Date; // Pay date
// }

// export function generateSalaryPayDates(
//   paySchedule: { paymentDay: number | null },
//   startDate: Date,
//   endsOn: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();


//   const dates: Date[] = [];
//   const payDay = paySchedule.paymentDay;

//   if (payDay === null) {
//     console.error(`❌ [generateSalaryPayDates] Payment day is null - required for salary wage system`);
//     throw new Error('Payment day is required for salary wage system');
//   }


//   const currentDate = new Date(startDate);
//   currentDate.setDate(1); // Start from first day of month
//   currentDate.setHours(0, 0, 0, 0);

  
//   let monthCount = 0;
//   const maxMonths = 120; // Safety limit: 10 years

//   while (currentDate <= endsOn && monthCount < maxMonths) {
//     monthCount++;
//     const lastDay = getLastDayOfMonth(currentDate);
//     const adjustedDay = Math.min(payDay, lastDay);
    


//     let payDate = normalizeToMidnight(
//       new Date(currentDate.getFullYear(), currentDate.getMonth(), adjustedDay)
//     );
    

//     // Adjust for weekends/holidays
//     const originalPayDate = new Date(payDate);
//     payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
    

//     // Only add if within date range
//     const isWithinRange = payDate >= startDate && payDate <= endsOn;
    
//     if (isWithinRange) {
//       dates.push(payDate);
//     } else {
//       console.warn(`⏭️ [generateSalaryPayDates] Skipped pay date (outside range):`, {
//         payDate: payDate.toISOString(),
//         rangeStart: startDate.toISOString(),
//         rangeEnd: endsOn.toISOString(),
//         reason: payDate < startDate ? 'Before start date' : 'After end date',
//       });
//     }

//     // Move to next month
//     const nextMonthDate = new Date(currentDate);
//     currentDate.setMonth(currentDate.getMonth() + 1);
//     currentDate.setDate(1);
//     currentDate.setHours(0, 0, 0, 0);
    
//   }

//   if (monthCount >= maxMonths) {
//     console.warn(`⚠️ [generateSalaryPayDates] Reached maximum month limit (${maxMonths}) - possible infinite loop prevented`);
//   }

//   // If no dates were generated, generate one at the end
//   if (dates.length === 0) {
//     console.warn(`⚠️ [generateSalaryPayDates] No dates generated, creating fallback pay date`);
    
//     let payDate = normalizeToMidnight(new Date(endsOn));
    
//     payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);

//     if (payDate < startDate) {
//       payDate = normalizeToMidnight(new Date(startDate));
//       payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
//     }

//     dates.push(payDate);
//   }

//   const totalDuration = Date.now() - functionStartTime;

//   return dates;
// }

// export function calculateSalaryPeriods(
//   payDates: Date[],
//   startDate: Date,
//   endDate: Date
// ): PayPeriod[] {
//   const functionStartTime = Date.now();


//   const periods: PayPeriod[] = [];

//   if (payDates.length === 0) {
//     console.warn(`⚠️ [calculateSalaryPeriods] No pay dates provided, returning empty periods`);
//     return periods;
//   }

//   let periodStart = normalizeToMidnight(new Date(startDate));

//   const processedCount = 0;
//   let skippedCount = 0;

// for (let i = 0; i < payDates.length; i++) {
//   const paymentDate = payDates[i];
//   const endsOnDate = normalizeToMidnight(paymentDate);
  
//   // Only skip if payment date is BEFORE period start
//   if (endsOnDate < periodStart) {
//     skippedCount++;
//     continue;
//   }
  
//   let periodEnd: Date;
  
//   // For the LAST period or when there's no next payment date
//   if (i === payDates.length - 1) {
//     periodEnd = normalizeToEndOfDay(endDate);
//   } else {
//     // Use the NEXT payment date to determine the end of THIS period
//     const nextPaymentDate = normalizeToMidnight(payDates[i + 1]);
    
//     // End the day BEFORE the next payment date
//     periodEnd = new Date(nextPaymentDate);
//     periodEnd.setDate(periodEnd.getDate() - 1);
//     periodEnd = normalizeToEndOfDay(periodEnd);
    
//     // 🔥 CRITICAL FIX: Don't go beyond the current payment date's month
//     const maxEndDate = normalizeToEndOfDay(paymentDate);
//     if (periodEnd > maxEndDate) {
//       periodEnd = maxEndDate;
//     }
//   }
  
//   // Ensure period end is not before period start
//   if (periodEnd < periodStart) {
//     periodEnd = normalizeToEndOfDay(periodStart);
//   }
  
//   const period = {
//     startsOn: periodStart,
//     endsOn: periodEnd,
//   };
  
//   periods.push(period);
  
//   // Next period starts the day after this period ends
//   periodStart = new Date(periodEnd);
//   periodStart.setDate(periodStart.getDate() + 1);
//   periodStart = normalizeToMidnight(periodStart);
  
//   if (periodStart > endDate) {
//     break;
//   }
// }

//   // Add final period if there's remaining time
//   if (periodStart < endDate) {

    
//     const finalPeriod = {
//       startsOn: periodStart,
//       endsOn: normalizeToEndOfDay(endDate),
//     };
    
//     periods.push(finalPeriod);
    

//   }



//   return periods;
// }
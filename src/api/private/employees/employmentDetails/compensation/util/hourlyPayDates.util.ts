// import { getLastDayOfMonth, normalizeToMidnight, normalizeToEndOfDay } from './dateNormalization';
// import { adjustForNonBusinessDay } from './dateAdjustments';

// export interface PayPeriod {
//   startsOn: Date;      // Start of period (00:00:00)
//   endsOn: Date;        // End of period (23:59:59.999)
// }

// export function generateHourlyPayDates(
//   paySchedule: {
//     compensationCycle: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'CUSTOM';
//     frequency: number;
//     paymentDay: number | null;
//     customPattern: string | null;
//   },
//   startDate: Date,
//   endDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();


//   const currentDate = new Date(startDate);
//   currentDate.setHours(0, 0, 0, 0);

//   let result: Date[];
  
//   switch (paySchedule.compensationCycle) {
//     case 'WEEKLY':
//       result = generateWeeklyPayDates(
//         paySchedule,
//         startDate,
//         currentDate,
//         endDate,
//         weekendDays,
//         holidayDates
//       );
//       break;
//     case 'BIWEEKLY':
//       result = generateBiweeklyPayDates(
//         paySchedule,
//         startDate,
//         currentDate,
//         endDate,
//         weekendDays,
//         holidayDates
//       );
//       break;
//     case 'MONTHLY':
//       result = generateMonthlyPayDates(
//         paySchedule,
//         startDate,
//         currentDate,
//         endDate,
//         weekendDays,
//         holidayDates
//       );
//       break;
//     case 'CUSTOM':
//       result = generateCustomPayDates(
//         paySchedule,
//         startDate,
//         currentDate,
//         endDate,
//         weekendDays,
//         holidayDates
//       );
//       break;
//     default:
//       console.error(`❌ [generateHourlyPayDates] Unsupported compensation cycle: ${paySchedule.compensationCycle}`);
//       throw new Error(
//         `Unsupported compensation cycle: ${paySchedule.compensationCycle}`
//       );
//   }

//   const totalDuration = Date.now() - functionStartTime;

//   return result;
// }

// function generateWeeklyPayDates(
//   paySchedule: { paymentDay: number | null },
//   startDate: Date,
//   currentDate: Date,
//   endDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();

//   const dates: Date[] = [];
//   const targetDayOfWeek = paySchedule.paymentDay;

//   if (targetDayOfWeek === null) {
//     console.error(`❌ [generateWeeklyPayDates] Payment day is null - required for weekly compensation`);
//     throw new Error('Payment day is required for weekly compensation cycle');
//   }

//   // Adjust to next target weekday
//   if (currentDate.getDay() !== targetDayOfWeek) {
//     const daysToAdd = (targetDayOfWeek + 7 - currentDate.getDay()) % 7;
//     currentDate.setDate(currentDate.getDate() + daysToAdd);
//   }

//   currentDate.setHours(0, 0, 0, 0);

//   let weekCount = 0;
//   const maxWeeks = 520; // Safety limit: 10 years

//   while (currentDate <= endDate && weekCount < maxWeeks) {
//     weekCount++;
//     let payDate = normalizeToMidnight(new Date(currentDate));
//     const originalPayDate = new Date(payDate);
    
//     payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
    


//     if (payDate >= startDate) {
//       dates.push(payDate);
//     } else {
//       //
//     }

//     currentDate.setDate(currentDate.getDate() + 7);
//     currentDate.setHours(0, 0, 0, 0);
//   }

//   if (weekCount >= maxWeeks) {
//     console.warn(`⚠️ [generateWeeklyPayDates] Reached maximum week limit (${maxWeeks}) - possible infinite loop prevented`);
//   }

//   const totalDuration = Date.now() - functionStartTime;


//   return dates;
// }

// function generateBiweeklyPayDates(
//   paySchedule: { customPattern: string | null },
//   startDate: Date,
//   currentDate: Date,
//   endDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();


//   const dates: Date[] = [];

//   if (!paySchedule.customPattern) {
//     console.error(`❌ [generateBiweeklyPayDates] Custom pattern is missing`);
//     throw new Error('Custom pattern is required for biweekly compensation cycle');
//   }

//   const payDays = paySchedule.customPattern
//     .split(',')
//     .map(Number)
//     .filter((n) => n >= 1 && n <= 31);

 

//   if (payDays.length !== 2) {
//     console.error(`❌ [generateBiweeklyPayDates] Invalid number of pay days: expected 2, got ${payDays.length}`);
//     throw new Error('Biweekly custom pattern must contain exactly two dates');
//   }

//   let monthCount = 0;
//   const maxMonths = 120; // Safety limit: 10 years

//   while (currentDate <= endDate && monthCount < maxMonths) {
//     monthCount++;
//     const lastDay = getLastDayOfMonth(currentDate);
    
 

//     for (const day of payDays) {
//       const adjustedDay = Math.min(day, lastDay);
//       let payDate = normalizeToMidnight(
//         new Date(currentDate.getFullYear(), currentDate.getMonth(), adjustedDay)
//       );
      
//       const originalPayDate = new Date(payDate);
//       payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
      
   

//       if (payDate >= startDate) {
//         dates.push(payDate);
//       } 
//     }

//     currentDate.setMonth(currentDate.getMonth() + 1);
//     currentDate.setDate(1);
//     currentDate.setHours(0, 0, 0, 0);
//   }

//   if (monthCount >= maxMonths) {
//     console.warn(`⚠️ [generateBiweeklyPayDates] Reached maximum month limit (${maxMonths}) - possible infinite loop prevented`);
//   }

//   const totalDuration = Date.now() - functionStartTime;


//   return dates;
// }

// function generateMonthlyPayDates(
//   paySchedule: { paymentDay: number | null },
//   startDate: Date,
//   currentDate: Date,
//   endDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();

//   const dates: Date[] = [];
//   const payDay = paySchedule.paymentDay;

//   if (payDay === null) {
//     console.error(`❌ [generateMonthlyPayDates] Payment day is null - required for monthly compensation`);
//     throw new Error('Payment day is required for monthly compensation cycle');
//   }


//   let monthCount = 0;
//   const maxMonths = 120; // Safety limit: 10 years

//   while (currentDate <= endDate && monthCount < maxMonths) {
//     monthCount++;
//     const lastDay = getLastDayOfMonth(currentDate);
//     const adjustedDay = Math.min(payDay, lastDay);
  

//     let payDate = normalizeToMidnight(
//       new Date(currentDate.getFullYear(), currentDate.getMonth(), adjustedDay)
//     );
    
//     const originalPayDate = new Date(payDate);
//     payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
    
  

//     if (payDate >= startDate) {
//       dates.push(payDate);
//     }

//     currentDate.setMonth(currentDate.getMonth() + 1);
//     currentDate.setDate(1);
//     currentDate.setHours(0, 0, 0, 0);
//   }

//   if (monthCount >= maxMonths) {
//     console.warn(`⚠️ [generateMonthlyPayDates] Reached maximum month limit (${maxMonths}) - possible infinite loop prevented`);
//   }

//   const totalDuration = Date.now() - functionStartTime;


//   return dates;
// }

// function generateCustomPayDates(
//   paySchedule: {
//     paymentDay: number | null;
//     frequency: number;
//     customPattern: string | null;
//   },
//   startDate: Date,
//   currentDate: Date,
//   endDate: Date,
//   weekendDays: string[],
//   holidayDates: string[]
// ): Date[] {
//   const functionStartTime = Date.now();

//   const dates: Date[] = [];

//   if (paySchedule.paymentDay === null) {
//     console.error(`❌ [generateCustomPayDates] Payment day is null - required for custom compensation`);
//     throw new Error('Payment day is required for custom compensation cycle');
//   }

//   if (paySchedule.customPattern) {
    
//     const payDays = paySchedule.customPattern
//       .split(',')
//       .map(Number)
//       .filter((n) => n >= 1 && n <= 31);

  
//     let monthCount = 0;
//     const maxMonths = 120; // Safety limit: 10 years

//     while (currentDate <= endDate && monthCount < maxMonths) {
//       monthCount++;
//       const lastDay = getLastDayOfMonth(currentDate);

//       for (const day of payDays) {
//         const adjustedDay = Math.min(day, lastDay);
//         let payDate = normalizeToMidnight(
//           new Date(currentDate.getFullYear(), currentDate.getMonth(), adjustedDay)
//         );
        
//         const originalPayDate = new Date(payDate);
//         payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
        
     

//         if (payDate >= startDate) {
//           dates.push(payDate);
//         } 
//       }

//       currentDate.setMonth(currentDate.getMonth() + 1);
//       currentDate.setDate(1);
//       currentDate.setHours(0, 0, 0, 0);
//     }

//     if (monthCount >= maxMonths) {
//       console.warn(`⚠️ [generateCustomPayDates] Reached maximum month limit (${maxMonths}) - possible infinite loop prevented`);
//     }
//   } else {
//     const frequency = paySchedule.frequency || 1;
    
//     let iterationCount = 0;
//     const maxIterations = 1000; // Safety limit
    
//     while (currentDate <= endDate && iterationCount < maxIterations) {
//       iterationCount++;
//       let payDate = normalizeToMidnight(new Date(currentDate));
//       const originalPayDate = new Date(payDate);
      
//       payDate = adjustForNonBusinessDay(payDate, weekendDays, holidayDates);
      
    

//       if (payDate >= startDate) {
//         dates.push(payDate);
//       } 

//       currentDate.setDate(currentDate.getDate() + frequency);
//       currentDate.setHours(0, 0, 0, 0);
//     }

//     if (iterationCount >= maxIterations) {
//       console.warn(`⚠️ [generateCustomPayDates] Reached maximum iteration limit (${maxIterations}) - possible infinite loop prevented`);
//     }
//   }

//   const totalDuration = Date.now() - functionStartTime;
  

//   return dates;
// }

// export function calculateHourlyPeriods(
//   payDates: Date[],
//   startDate: Date,
//   endDate?: Date
// ): PayPeriod[] {
//   const functionStartTime = Date.now();

//   if (payDates.length === 0) {
//     console.warn(`⚠️ [calculateHourlyPeriods] No pay dates provided, returning empty periods`);
//     return [];
//   }

//   const periods: PayPeriod[] = [];

//   // First period starts from the provided start date
//   let currentStart = normalizeToMidnight(startDate);

//   let processedCount = 0;

//   for (let i = 0; i < payDates.length; i++) {
//     const endsOnDate = payDates[i];
//     const payDate = normalizeToMidnight(endsOnDate);
    

    
//     // Calculate period end (day before next pay date or end date)
//     let periodEnd: Date;
    
//     if (i < payDates.length - 1) {
//       // End the day before the next pay date
//       const nextPayDate = normalizeToMidnight(payDates[i + 1]);
//       periodEnd = new Date(nextPayDate);
//       periodEnd.setDate(periodEnd.getDate() - 1);
//       periodEnd = normalizeToEndOfDay(periodEnd);
      
//       const periodLengthDays = Math.ceil((periodEnd.getTime() - currentStart.getTime()) / (1000 * 60 * 60 * 24));
    
//     } else if (endDate) {
//       // Last period: use the provided end date
//       periodEnd = normalizeToEndOfDay(endDate);
//       const periodLengthDays = Math.ceil((periodEnd.getTime() - currentStart.getTime()) / (1000 * 60 * 60 * 24));
   
//     } else {
//       // No end date provided: pay date is the end
//       periodEnd = normalizeToEndOfDay(payDate);
//       const periodLengthDays = Math.ceil((periodEnd.getTime() - currentStart.getTime()) / (1000 * 60 * 60 * 24));
    
//     }
    
//     // Ensure period end is not before period start
//     if (periodEnd < currentStart) {
//       console.warn(`⚠️ [calculateHourlyPeriods] Period ${i + 1}: Period end before period start, adjusting`, {
//         originalPeriodEnd: periodEnd.toISOString(),
//         currentStart: currentStart.toISOString(),
//         differenceDays: Math.floor((currentStart.getTime() - periodEnd.getTime()) / (1000 * 60 * 60 * 24)),
//       });
//       periodEnd = normalizeToEndOfDay(currentStart);
//     }
    
//     const period = {
//       startsOn: currentStart,
//       endsOn: periodEnd,
//     };
    
//     periods.push(period);
//     processedCount++;
    
   
    
//     // Next period starts the day after this period ends
//     currentStart = new Date(periodEnd);
//     currentStart.setDate(currentStart.getDate() + 1);
//     currentStart = normalizeToMidnight(currentStart);
    
//   }

//   const totalDuration = Date.now() - functionStartTime;


//   return periods;
// }
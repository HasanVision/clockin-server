// // util/dateNormalization.ts

// export function getLastDayOfMonth(date: Date): number {
//   const result = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
//   return result;
// }

// export function normalizeToMidnight(date: Date): Date {
//   const original = new Date(date);
//   const normalized = new Date(date);
//   normalized.setHours(0, 0, 0, 0);
//   normalized.setMilliseconds(0);
  
//   return normalized;
// }

// export function normalizeToEndOfDay(date: Date): Date {
//   const original = new Date(date);
//   const normalized = new Date(date);
//   normalized.setHours(23, 59, 59, 999);
  
//   return normalized;
// }

// export function getStartOfPeriod(date: Date): Date {
//   const result = normalizeToMidnight(date);
//   return result;
// }

// export function getEndOfPeriod(startDate: Date, frequencyDays: number): Date {
//   const endDate = new Date(startDate);
//   endDate.setDate(endDate.getDate() + frequencyDays - 1);
//   const result = normalizeToEndOfDay(endDate);
  
//   return result;
// }

// export function getNextPeriodStart(previousEndDate: Date): Date {
//   const nextStart = new Date(previousEndDate);
//   nextStart.setDate(nextStart.getDate() + 1);
//   const result = normalizeToMidnight(nextStart);
  
//   return result;
// }

// export function validatePeriodOverlap(
//   periods: Array<{ startsOn: Date; endsOn: Date }>
// ): void {
  
//   for (let i = 1; i < periods.length; i++) {
//     const prev = periods[i - 1];
//     const curr = periods[i];
    

    
//     // Check for gap
//     const expectedStart = getNextPeriodStart(prev.endsOn);
//     if (curr.startsOn.getTime() !== expectedStart.getTime()) {
//       const gapDays = Math.floor((curr.startsOn.getTime() - expectedStart.getTime()) / (1000 * 60 * 60 * 24));
//       console.error(`❌ [validatePeriodOverlap] GAP detected between period ${i - 1} and ${i}:`, {
//         expectedStart: expectedStart.toISOString(),
//         actualStart: curr.startsOn.toISOString(),
//         gapDays,
//       });
//       throw new Error(
//         `Gap detected between period ${i - 1} and ${i}: ` +
//         `Expected start ${expectedStart.toISOString()}, ` +
//         `got ${curr.startsOn.toISOString()}. Gap of ${gapDays} day(s).`
//       );
//     }
    
//     // Check for overlap
//     if (curr.startsOn <= prev.endsOn) {
//       const overlapDays = Math.floor((prev.endsOn.getTime() - curr.startsOn.getTime()) / (1000 * 60 * 60 * 24)) + 1;
//       console.error(`❌ [validatePeriodOverlap] OVERLAP detected between period ${i - 1} and ${i}:`, {
//         prevEnds: prev.endsOn.toISOString(),
//         currStarts: curr.startsOn.toISOString(),
//         overlapDays,
//       });
//       throw new Error(
//         `Overlap detected between period ${i - 1} and ${i}: ` +
//         `Previous ends at ${prev.endsOn.toISOString()}, ` +
//         `Next starts at ${curr.startsOn.toISOString()}. Overlap of ${overlapDays} day(s).`
//       );
//     }
    
//   }
  
// }
// // payPeriodValidation.util.ts

// import { ValidationData } from '../../../../../../zod';
// import { normalizeToMidnight } from '../util/dateNormalization';
// import { PayPeriod } from '../util/salaryPayDates.util';
// import {
//   PayPeriodValidationMessageGenerator,
//   type Locale,
// } from './pay-period-validation.generator';

// export interface ValidationResult {
//   isValid: boolean;
//   issues: ValidationIssue[];
//   summary: string;
//   localizedSummary?: { title: string; body: string };
//   localizedIssues?: { title: string; body: string }[];
// }

// export interface ValidationIssue {
//   type: 'GAP' | 'OVERLAP' | 'ZERO_DURATION' | 'DATE_ORDER';
//   message: string;
//   periodIndex?: number;
//   details: {
//     expected?: Date;
//     actual?: Date;
//     durationDays?: number;
//   };
// }

// // Localized validation function
// export function validatePayPeriodsLocalized(
//   periods: PayPeriod[],
//   startDate: Date,
//   endsOn: Date,
//   wageSystem: 'SALARY' | 'HOURLY' = 'SALARY',
//   locale: Locale = 'en',
//   timezone?: string,
// ): ValidationResult {
//   const issues: ValidationIssue[] = [];
//   const messageGenerator = new PayPeriodValidationMessageGenerator();
//   const localizedIssues: { title: string; body: string }[] = [];

//   if (periods.length === 0) {
//     const localizedSummary = messageGenerator.generateMessage(
//       locale,
//       { summary: true },
//       { timezone },
//     );

//     return {
//       isValid: true,
//       issues: [],
//       summary: 'No periods to validate',
//       localizedSummary,
//     };
//   }

//   for (let i = 1; i < periods.length; i++) {
//     const current = periods[i];
//     const previous = periods[i - 1];

//     const previousEnd = normalizeToMidnight(new Date(previous.endsOn));
//     const expectedGapStart = new Date(previousEnd);
//     expectedGapStart.setDate(expectedGapStart.getDate() + 1);

//     const actualStart = normalizeToMidnight(new Date(current.startsOn));

//     if (actualStart.getTime() !== expectedGapStart.getTime()) {
//       const gapType = actualStart < expectedGapStart ? 'OVERLAP' : 'GAP';

//       const issue: ValidationIssue = {
//         type: gapType,
//         message: `Incorrect gap between period ${i} and ${i + 1}. Expected +1 day gap`,
//         periodIndex: i,
//         details: {
//           expected: expectedGapStart,
//           actual: actualStart,
//         },
//       };

//       issues.push(issue);

//       const localizedMessage = messageGenerator.generateMessage(
//         locale,
//         {
//           issueType: gapType,
//           periodNumber: i + 1,
//           expectedDate: expectedGapStart.toISOString(),
//           actualDate: actualStart.toISOString(),
//           wageSystem,
//         },
//         { timezone },
//       );

//       localizedIssues.push(localizedMessage);
//     }
//   }

//   for (let i = 1; i < periods.length; i++) {
//     const current = periods[i];
//     const previous = periods[i - 1];

//     if (current.startsOn <= previous.endsOn) {
//       const issue: ValidationIssue = {
//         type: 'OVERLAP',
//         message: `Overlap between period ${i} and ${i + 1}`,
//         periodIndex: i,
//         details: {
//           expected: new Date(previous.endsOn),
//           actual: new Date(current.startsOn),
//         },
//       };

//       issues.push(issue);

//       const localizedMessage = messageGenerator.generateMessage(
//         locale,
//         {
//           issueType: 'OVERLAP',
//           periodNumber: i + 1,
//           expectedDate: previous.endsOn.toISOString(),
//           actualDate: current.startsOn.toISOString(),
//         },
//         { timezone },
//       );

//       localizedIssues.push(localizedMessage);
//     }
//   }

//   periods.forEach((period, index) => {
//     const duration = Math.floor(
//       (period.endsOn.getTime() - period.startsOn.getTime()) / (1000 * 60 * 60 * 24),
//     );

//     if (duration < 0) {
//       const issue: ValidationIssue = {
//         type: 'DATE_ORDER',
//         message: `Period ${index + 1} ends before it starts`,
//         periodIndex: index,
//         details: {
//           durationDays: duration,
//         },
//       };

//       issues.push(issue);

//       // logPayPeriodValidation('Issue detected: DATE_ORDER', issue);

//       const localizedMessage = messageGenerator.generateMessage(
//         locale,
//         {
//           issueType: 'DATE_ORDER',
//           periodNumber: index + 1,
//           durationDays: duration,
//         },
//         { timezone },
//       );

//       localizedIssues.push(localizedMessage);

//       // logPayPeriodValidation('Localized issue generated', localizedMessage);
//     } else if (duration === 0 && wageSystem === 'SALARY') {
//       const issue: ValidationIssue = {
//         type: 'ZERO_DURATION',
//         message: `Period ${index + 1} has zero duration (0 days)`,
//         periodIndex: index,
//         details: {
//           durationDays: 0,
//         },
//       };

//       issues.push(issue);

//       // logPayPeriodValidation('Issue detected: ZERO_DURATION', issue);

//       const localizedMessage = messageGenerator.generateMessage(
//         locale,
//         {
//           issueType: 'ZERO_DURATION',
//           periodNumber: index + 1,
//           durationDays: 0,
//           wageSystem,
//         },
//         { timezone },
//       );

//       localizedIssues.push(localizedMessage);

//       // logPayPeriodValidation('Localized issue generated', localizedMessage);
//     }
//   });

//   // logPayPeriodValidation('Step 3 complete', {
//   //   issueCount: issues.length,
//   // });

//   // logPayPeriodValidation('Step 4: Checking full date range coverage');

//   // 4. Check if periods cover the entire date range
//   const normalizedStartDate = normalizeToMidnight(new Date(startDate));

//   const normalizedEndsOn = normalizeToMidnight(new Date(endsOn));

//   const firstPeriodStart = normalizeToMidnight(new Date(periods[0].startsOn));

//   const lastPeriodEnd = normalizeToMidnight(new Date(periods[periods.length - 1].endsOn));

//   // logPayPeriodValidation('Date range coverage values', {
//   //   startDate,
//   //   startDateISO: startDate?.toISOString?.(),
//   //   endsOn,
//   //   endsOnISO: endsOn?.toISOString?.(),
//   //   firstPeriodStart,
//   //   firstPeriodStartISO: firstPeriodStart.toISOString(),
//   //   lastPeriodEnd,
//   //   lastPeriodEndISO: lastPeriodEnd.toISOString(),
//   //   hasGapBeforeFirstPeriod: firstPeriodStart > startDate,
//   //   hasGapAfterLastPeriod: lastPeriodEnd < endsOn,
//   // });

//   if (firstPeriodStart > normalizedStartDate) {
//     const issue: ValidationIssue = {
//       type: 'GAP',
//       message: 'Gap before first period',
//       details: {
//         expected: normalizedStartDate,
//         actual: firstPeriodStart,
//       },
//     };

//     issues.push(issue);

//     // logPayPeriodValidation('Issue detected: Gap before first period', issue);

//     const localizedMessage = messageGenerator.generateMessage(
//       locale,
//       {
//         issueType: 'GAP',
//         expectedDate: normalizedStartDate.toISOString(),
//         actualDate: firstPeriodStart.toISOString(),
//       },
//       { timezone },
//     );

//     localizedIssues.push(localizedMessage);

//     // logPayPeriodValidation('Localized issue generated', localizedMessage);
//   }

//   if (lastPeriodEnd < normalizedEndsOn) {
//     const issue: ValidationIssue = {
//       type: 'GAP',
//       message: 'Gap after last period',
//       details: {
//         expected: normalizedEndsOn,
//         actual: lastPeriodEnd,
//       },
//     };

//     issues.push(issue);

//     // logPayPeriodValidation('Issue detected: Gap after last period', issue);

//     const localizedMessage = messageGenerator.generateMessage(
//       locale,
//       {
//         issueType: 'GAP',
//         expectedDate: normalizedEndsOn.toISOString(),
//         actualDate: lastPeriodEnd.toISOString(),
//       },
//       { timezone },
//     );

//     localizedIssues.push(localizedMessage);

//     // logPayPeriodValidation('Localized issue generated', localizedMessage);
//   }

//   // logPayPeriodValidation('Step 4 complete', {
//   //   issueCount: issues.length,
//   // });

//   // logPayPeriodValidation('Generating localized summary');

//   const localizedSummary = messageGenerator.generateMessage(
//     locale,
//     {
//       summary: true,
//       issueCount: issues.length,
//       periodCount: periods.length,
//     },
//     { timezone },
//   );

//   const result: ValidationResult = {
//     isValid: issues.length === 0,
//     issues,
//     summary:
//       issues.length === 0
//         ? 'All periods are valid and contiguous'
//         : `Found ${issues.length} validation issues`,
//     localizedSummary,
//     localizedIssues,
//   };

//   // logPayPeriodValidation('Validation result', {
//   //   isValid: result.isValid,
//   //   issueCount: result.issues.length,
//   //   summary: result.summary,
//   //   localizedSummary,
//   //   localizedIssuesCount: localizedIssues.length,
//   //   issues: result.issues,
//   // });

//   // logPayPeriodValidation('END validatePayPeriodsLocalized');
//   // logPayPeriodValidation('==============================\n');

//   return result;
// }

// // Keep the original function for backward compatibility
// export function validatePayPeriods(
//   periods: PayPeriod[],
//   startDate: Date,
//   endsOn: Date,
//   wageSystem: 'SALARY' | 'HOURLY' = 'SALARY',
// ): ValidationResult {
//   // logPayPeriodValidation('START validatePayPeriods wrapper', {
//   //   periodsCount: periods.length,
//   //   startDate,
//   //   endsOn,
//   //   wageSystem,
//   // });

//   const result = validatePayPeriodsLocalized(periods, startDate, endsOn, wageSystem, 'en');

//   // logPayPeriodValidation('END validatePayPeriods wrapper', {
//   //   isValid: result.isValid,
//   //   issueCount: result.issues.length,
//   // });

//   return result;
// }

// export function formatValidationResults(
//   result: ValidationResult,
//   locale: Locale,
//   timezone?: string,
// ): ValidationData {
//   // logPayPeriodValidation('\n==============================');
//   // logPayPeriodValidation('START formatValidationResults');
//   // logPayPeriodValidation('==============================');

//   // logPayPeriodValidation('Input validation result', {
//   //   isValid: result.isValid,
//   //   issueCount: result.issues.length,
//   //   summary: result.summary,
//   //   locale,
//   //   timezone,
//   //   hasLocalizedSummary: Boolean(result.localizedSummary),
//   //   localizedIssuesCount: result.localizedIssues?.length ?? 0,
//   // });

//   const issues = result.issues.map((issue, index) => {
//     // logPayPeriodValidation(`Formatting issue #${index + 1}`, {
//     //   index,
//     //   issue,
//     //   hasLocalizedMessage: Boolean(result.localizedIssues?.[index]),
//     // });

//     const baseIssue: any = {
//       type: issue.type,
//       message: issue.message,
//       period: issue.periodIndex !== undefined ? issue.periodIndex + 1 : 'N/A',
//       details: {
//         ...issue.details,
//         expected: issue.details.expected?.toISOString(),
//         actual: issue.details.actual?.toISOString(),
//       },
//     };

//     if (result.localizedIssues?.[index]) {
//       baseIssue.localizedMessage = result.localizedIssues[index];

//       // logPayPeriodValidation(`Localized message attached to issue #${index + 1}`, {
//       //   localizedMessage: result.localizedIssues[index],
//       // });
//     }

//     // logPayPeriodValidation(`Formatted issue #${index + 1}`, baseIssue);

//     return baseIssue;
//   });

//   const severity = result.issues.some(
//     (issue) => issue.type === 'DATE_ORDER' || issue.type === 'OVERLAP',
//   )
//     ? 'ERROR'
//     : result.issues.some((issue) => issue.type === 'GAP')
//       ? 'WARNING'
//       : 'INFO';

//   // logPayPeriodValidation('Severity calculated', {
//   //   severity,
//   //   hasDateOrderOrOverlap: result.issues.some(
//   //     (issue) => issue.type === 'DATE_ORDER' || issue.type === 'OVERLAP'
//   //   ),
//   //   hasGap: result.issues.some((issue) => issue.type === 'GAP'),
//   // });

//   const responseData: ValidationData = {
//     valid: result.isValid,
//     issueCount: result.issues.length,
//     summary: result.summary,
//     issues,
//     severity,
//     periodCount: 0, // This will be set by the caller
//     dateRange: {
//       start: '', // This will be set by the caller
//       end: '', // This will be set by the caller
//       durationDays: 0, // This will be set by the caller
//     },
//   };

//   if (result.localizedSummary) {
//     responseData.localizedSummary = result.localizedSummary;

//     // logPayPeriodValidation('Localized summary attached', {
//     //   localizedSummary: result.localizedSummary,
//     // });
//   }

//   // logPayPeriodValidation('Formatted validation response', responseData);
//   // logPayPeriodValidation('END formatValidationResults');
//   // logPayPeriodValidation('==============================\n');

//   return responseData;
// }

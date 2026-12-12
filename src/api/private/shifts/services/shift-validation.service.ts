// // services/shift-validation.service.ts

// import { Locale } from "../../components/notifications/getProcessor/shift-attendance.generator";
// import { ShiftTimeValidator } from "../shift-validation.util";


// export interface ShiftValidationResult {
//   isValid: boolean;
//   issues: any[];
//   summary: string | null;
// }

// export class ShiftValidationService {
//   /**
//    * Validate shift template days
//    */
//   static validateShiftDays(
//     shiftTemplatedays: any[],
//     options?: { locale?: Locale; strict?: boolean }
//   ): ShiftValidationResult {
//     const locale = options?.locale || 'en';
//     const validationErrors = ShiftTimeValidator.validateScheduleConsistency(
//       shiftTemplatedays,
//       { locale }
//     );

//     const isValid = ShiftTimeValidator.isValid(validationErrors);
    
//     // In strict mode, treat warnings as errors
//     if (options?.strict && !isValid) {
//       return {
//         isValid: false,
//         issues: validationErrors,
//         summary: ShiftTimeValidator.formatErrors(validationErrors),
//       };
//     }

//     return {
//       isValid,
//       issues: validationErrors.length > 0 ? validationErrors : [],
//       summary: validationErrors.length > 0 
//         ? ShiftTimeValidator.formatErrors(validationErrors) 
//         : null,
//     };
//   }

//   /**
//    * Log validation issues to console (for debugging)
//    */
//   static logValidationIssues(validationResult: ShiftValidationResult, shiftName?: string): void {
//     if (!validationResult.issues || validationResult.issues.length === 0) {
//       return;
//     }

//     console.warn('⚠️⚠️⚠️ SHIFT VALIDATION WARNINGS ⚠️⚠️⚠️');
//     if (shiftName) {
//       console.warn(`Shift: ${shiftName}`);
//     }
//     console.warn(`Found ${validationResult.issues.length} validation issue(s):`);
//     console.warn('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
//     validationResult.issues.forEach((error, index) => {
//       console.warn(`\n❌ Issue ${index + 1}: [${error.code}]`);
//       if (error.dayId) {
//         console.warn(`   Day: ${error.weekdayName || error.dayId} (Index: ${error.dayIndex})`);
//       }
//       if (error.breakId) {
//         console.warn(`   Break: ${error.breakId} (Index: ${error.breakIndex})`);
//       }
//       console.warn(`   Field: ${error.field}`);
//       console.warn(`   Message: ${error.message}`);
//       if (error.details) {
//         console.warn(`   Details:`, error.details);
//       }
//     });
    
//     console.warn('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
//     console.warn('📝 Summary of validation issues:');
//     console.warn(validationResult.summary);
//     console.warn('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
//   }
// }
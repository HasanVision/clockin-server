// import { Locale } from "../components/notifications/getProcessor/shift-attendance.generator";

// export interface ValidationError {
//   field: string;
//   code: string;
//   message: string;
//   details?: any;
//   dayId?: string;
//   dayIndex?: number;
//   breakId?: string;
//   breakIndex?: number;
//   weekdayName?: string;
// }

// export interface ShiftValidationOptions {
//   maxShiftDurationHours?: number;
//   minShiftDurationHours?: number;
//   maxBreakDurationHours?: number;
//   minBreakDurationMinutes?: number;
//   allowOvernightWithoutFlag?: boolean;
//   enforceBreakOrder?: boolean;
//   locale?: Locale;
// }

// export class ShiftTimeValidator {
//   private static readonly DEFAULT_OPTIONS: ShiftValidationOptions = {
//     maxShiftDurationHours: 24,
//     minShiftDurationHours: 0.5,
//     maxBreakDurationHours: 4,
//     minBreakDurationMinutes: 5,
//     allowOvernightWithoutFlag: false,
//     enforceBreakOrder: true,
//     locale: "en",
//   };

//   // Weekday translations
//   private static readonly weekdayTranslations: Record<
//     Locale,
//     Record<string, string>
//   > = {
//     en: {
//       Monday: "Monday",
//       Tuesday: "Tuesday",
//       Wednesday: "Wednesday",
//       Thursday: "Thursday",
//       Friday: "Friday",
//       Saturday: "Saturday",
//       Sunday: "Sunday",
//     },
//     ar: {
//       Monday: "الاثنين",
//       Tuesday: "الثلاثاء",
//       Wednesday: "الأربعاء",
//       Thursday: "الخميس",
//       Friday: "الجمعة",
//       Saturday: "السبت",
//       Sunday: "الأحد",
//     },
//     fr: {
//       Monday: "Lundi",
//       Tuesday: "Mardi",
//       Wednesday: "Mercredi",
//       Thursday: "Jeudi",
//       Friday: "Vendredi",
//       Saturday: "Samedi",
//       Sunday: "Dimanche",
//     },
//     de: {
//       Monday: "Montag",
//       Tuesday: "Dienstag",
//       Wednesday: "Mittwoch",
//       Thursday: "Donnerstag",
//       Friday: "Freitag",
//       Saturday: "Samstag",
//       Sunday: "Sonntag",
//     },
//     tr: {
//       Monday: "Pazartesi",
//       Tuesday: "Salı",
//       Wednesday: "Çarşamba",
//       Thursday: "Perşembe",
//       Friday: "Cuma",
//       Saturday: "Cumartesi",
//       Sunday: "Pazar",
//     },
//     es: {
//       Monday: "Lunes",
//       Tuesday: "Martes",
//       Wednesday: "Miércoles",
//       Thursday: "Jueves",
//       Friday: "Viernes",
//       Saturday: "Sábado",
//       Sunday: "Domingo",
//     },
//   };

//   // i18n messages
//   private static readonly messages: Record<Locale, Record<string, any>> = {
//     en: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: Shift start time is required`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: Shift end time is required`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: End time must be after start time. Check "Ends on next day" if this is an overnight shift.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: Shift duration (${hours.toFixed(
//           1,
//         )}h) is less than minimum recommended (${min}h)`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: Shift duration (${hours.toFixed(
//           1,
//         )}h) exceeds maximum recommended (${max}h)`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Break end time is before start time. Check "Ends on next day" if overnight.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": Break duration (${minutes}m) is less than minimum (${min}m)`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": Break duration (${hours.toFixed(
//           1,
//         )}h) exceeds maximum (${max}h)`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Break starts before shift begins`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Break ends after shift ends`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": Break overlaps with previous break "${prevBreakName}"`,
//       emptySchedule: "Schedule has no days configured",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `Duplicate weekday: "${weekday}" appears on days ${day1} and ${day2}`,
//     },
//     ar: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: وقت بداية الوردية مطلوب`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: وقت نهاية الوردية مطلوب`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: يجب أن يكون وقت النهاية بعد وقت البداية. حدد "ينتهي في اليوم التالي" إذا كانت الوردية تمتد لليوم التالي.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: مدة الوردية (${hours.toFixed(
//           1,
//         )} ساعة) أقل من الحد الأدنى الموصى به (${min} ساعة)`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: مدة الوردية (${hours.toFixed(
//           1,
//         )} ساعة) تتجاوز الحد الأقصى الموصى به (${max} ساعة)`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": وقت نهاية الاستراحة يسبق وقت البداية. حدد "ينتهي في اليوم التالي" إذا كانت الاستراحة تمتد لليوم التالي.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": مدة الاستراحة (${minutes} دقيقة) أقل من الحد الأدنى (${min} دقيقة)`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": مدة الاستراحة (${hours.toFixed(
//           1,
//         )} ساعة) تتجاوز الحد الأقصى (${max} ساعة)`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": تبدأ الاستراحة قبل بدء الوردية`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": تنتهي الاستراحة بعد انتهاء الوردية`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": الاستراحة تتداخل مع الاستراحة السابقة "${prevBreakName}"`,
//       emptySchedule: "لا توجد أيام مكونة في الجدول",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `يوم مكرر: "${weekday}" يظهر في اليومين ${day1} و ${day2}`,
//     },
//     fr: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: L'heure de début du quart est requise`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: L'heure de fin du quart est requise`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: L'heure de fin doit être après l'heure de début. Cochez "Se termine le lendemain" s'il s'agit d'un quart de nuit.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: La durée du quart (${hours.toFixed(
//           1,
//         )}h) est inférieure au minimum recommandé (${min}h)`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: La durée du quart (${hours.toFixed(
//           1,
//         )}h) dépasse le maximum recommandé (${max}h)`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": L'heure de fin de pause est avant l'heure de début. Cochez "Se termine le lendemain" si nécessaire.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": La durée de pause (${minutes}m) est inférieure au minimum (${min}m)`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": La durée de pause (${hours.toFixed(
//           1,
//         )}h) dépasse le maximum (${max}h)`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": La pause commence avant le début du quart`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": La pause se termine après la fin du quart`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": La pause chevauche la pause précédente "${prevBreakName}"`,
//       emptySchedule: "Aucun jour configuré dans l'horaire",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `Jour en double: "${weekday}" apparaît aux jours ${day1} et ${day2}`,
//     },
//     de: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: Schichtbeginn ist erforderlich`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: Schichtende ist erforderlich`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: Die Endzeit muss nach der Startzeit liegen. Aktivieren Sie "Endet am nächsten Tag" für Nachtschichten.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: Schichtdauer (${hours.toFixed(
//           1,
//         )}h) ist unter dem empfohlenen Minimum (${min}h)`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: Schichtdauer (${hours.toFixed(
//           1,
//         )}h) überschreitet das empfohlene Maximum (${max}h)`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Pausenende liegt vor Pausenbeginn. Aktivieren Sie "Endet am nächsten Tag" wenn nötig.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": Pausendauer (${minutes}m) ist unter dem Minimum (${min}m)`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": Pausendauer (${hours.toFixed(
//           1,
//         )}h) überschreitet das Maximum (${max}h)`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Pause beginnt vor Schichtbeginn`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Pause endet nach Schichtende`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": Pause überschneidet sich mit vorheriger Pause "${prevBreakName}"`,
//       emptySchedule: "Keine Tage im Zeitplan konfiguriert",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `Doppelter Wochentag: "${weekday}" erscheint an den Tagen ${day1} und ${day2}`,
//     },
//     tr: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: Vardiya başlangıç saati gerekli`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: Vardiya bitiş saati gerekli`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: Bitiş saati başlangıç saatinden sonra olmalıdır. Gece vardiyası için "Ertesi gün biter" seçeneğini işaretleyin.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: Vardiya süresi (${hours.toFixed(
//           1,
//         )}s) önerilen minimum sürenin (${min}s) altında`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: Vardiya süresi (${hours.toFixed(
//           1,
//         )}s) önerilen maksimum süreyi (${max}s) aşıyor`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Mola bitiş saati başlangıç saatinden önce. Gerekirse "Ertesi gün biter" seçeneğini işaretleyin.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": Mola süresi (${minutes}dk) minimum sürenin (${min}dk) altında`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": Mola süresi (${hours.toFixed(
//           1,
//         )}s) maksimum süreyi (${max}s) aşıyor`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Mola vardiya başlangıcından önce başlıyor`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": Mola vardiya bitişinden sonra bitiyor`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": Mola, önceki mola "${prevBreakName}" ile çakışıyor`,
//       emptySchedule: "Takvimde yapılandırılmış gün yok",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `Tekrarlanan gün: "${weekday}" ${day1} ve ${day2}. günlerde görünüyor`,
//     },
//     es: {
//       missingStartTime: (weekday: string) =>
//         `${weekday}: Se requiere la hora de inicio del turno`,
//       missingEndTime: (weekday: string) =>
//         `${weekday}: Se requiere la hora de fin del turno`,
//       endTimeBeforeStart: (weekday: string) =>
//         `${weekday}: La hora de fin debe ser después de la hora de inicio. Marque "Termina al día siguiente" si es un turno nocturno.`,
//       shiftTooShort: (weekday: string, hours: number, min: number) =>
//         `${weekday}: La duración del turno (${hours.toFixed(
//           1,
//         )}h) es menor que el mínimo recomendado (${min}h)`,
//       shiftTooLong: (weekday: string, hours: number, max: number) =>
//         `${weekday}: La duración del turno (${hours.toFixed(
//           1,
//         )}h) excede el máximo recomendado (${max}h)`,
//       breakEndBeforeStart: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": La hora de fin de la pausa es anterior a la hora de inicio. Marque "Termina al día siguiente" si es necesario.`,
//       breakTooShort: (
//         weekday: string,
//         breakName: string,
//         minutes: number,
//         min: number,
//       ) =>
//         `${weekday} - "${breakName}": La duración de la pausa (${minutes}m) es menor que el mínimo (${min}m)`,
//       breakTooLong: (
//         weekday: string,
//         breakName: string,
//         hours: number,
//         max: number,
//       ) =>
//         `${weekday} - "${breakName}": La duración de la pausa (${hours.toFixed(
//           1,
//         )}h) excede el máximo (${max}h)`,
//       breakStartsBeforeShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": La pausa comienza antes del inicio del turno`,
//       breakEndsAfterShift: (weekday: string, breakName: string) =>
//         `${weekday} - "${breakName}": La pausa termina después del fin del turno`,
//       breaksOverlap: (
//         weekday: string,
//         breakName: string,
//         prevBreakName: string,
//       ) =>
//         `${weekday} - "${breakName}": La pausa se superpone con la pausa anterior "${prevBreakName}"`,
//       emptySchedule: "No hay días configurados en el horario",
//       duplicateWeekday: (weekday: string, day1: number, day2: number) =>
//         `Día duplicado: "${weekday}" aparece en los días ${day1} y ${day2}`,
//     },
//   };

//   private static getTranslatedWeekday(
//     locale: Locale | undefined,
//     englishName: string,
//   ): string {
//     const validLocale =
//       locale && this.weekdayTranslations[locale] ? locale : "en";
//     const translation = this.weekdayTranslations[validLocale][englishName];
//     return translation || englishName;
//   }

//   private static getMessage(
//     locale: Locale | undefined,
//     key: string,
//     ...args: any[]
//   ): string {
//     const validLocale = locale && this.messages[locale] ? locale : "en";
//     const messages = this.messages[validLocale];
//     const messageFn = messages[key];

//     if (typeof messageFn === "function") {
//       return messageFn(...args);
//     }

//     const englishMessages = this.messages.en;
//     const englishMessageFn = englishMessages[key];
//     if (typeof englishMessageFn === "function") {
//       return englishMessageFn(...args);
//     }

//     return `[Missing translation: ${key}]`;
//   }

//   /**
//    * Helper to convert string or Date to Date object
//    */
//   private static toDate(timeValue: string | Date): Date {
//     if (timeValue instanceof Date) {
//       return timeValue;
//     }
//     const date = new Date(timeValue);
//     return isNaN(date.getTime()) ? new Date(0) : date;
//   }

//   /**
//    * Extract time components (hours, minutes) from a Date or ISO string
//    */
//   private static extractTimeComponents(timeValue: string | Date): {
//     hours: number;
//     minutes: number;
//   } {
//     const date = this.toDate(timeValue);
//     return {
//       hours: date.getUTCHours(),
//       minutes: date.getUTCMinutes(),
//     };
//   }

//   private static getDurationInMinutes(
//     start: string | Date,
//     end: string | Date,
//     isEndNextDay?: boolean,
//   ): number {
//     const startDate = this.toDate(start);
//     const endDate = this.toDate(end);

//     // Extract time components from UTC
//     const startHours = startDate.getUTCHours();
//     const startMinutes = startDate.getUTCMinutes();
//     const endHours = endDate.getUTCHours();
//     const endMinutes = endDate.getUTCMinutes();

//     const startTotalMinutes = startHours * 60 + startMinutes;
//     let endTotalMinutes = endHours * 60 + endMinutes;

//     // NORMALIZATION: If not marked as overnight, assume end time is on the same logical day
//     // This handles timezone shifts where UTC shows next day but local time is same day
//     if (!isEndNextDay) {
//       // If end time appears to be on the next UTC day but flag says not overnight,
//       // it's likely a timezone issue (e.g., Toronto UTC-4: 9:30 PM local = 01:30 UTC next day)
//       if (
//         endTotalMinutes < startTotalMinutes &&
//         endDate.getUTCDate() !== startDate.getUTCDate()
//       ) {
//         // Add 24 hours to end time to normalize to same logical day
//         const originalEndMinutes = endTotalMinutes;
//         endTotalMinutes += 24 * 60;
//       }
//     } else {
//       // If marked as overnight, add 24 hours to end time
//       endTotalMinutes += 24 * 60;
//     }

//     const duration = endTotalMinutes - startTotalMinutes;

//     // Validate negative duration only when it truly doesn't make sense
//     if (duration < 0) {
//       return -1;
//     }

//     return duration;
//   }

//   /**
//    * Normalize a day object to ensure it has all required properties
//    */
//   private static normalizeDay(day: any, index: number, locale?: Locale): any {
//     const englishWeekdayName = day.weekday?.name || `Day ${index + 1}`;
//     const translatedWeekdayName = this.getTranslatedWeekday(
//       locale,
//       englishWeekdayName,
//     );

//     return {
//       id: day.id,
//       startTime: day.startTime,
//       endTime: day.endTime,
//       isEndNextDay: day.isEndNextDay || false,
//       isDeleted: day.isDeleted || false,
//       weekday: {
//         id: day.weekday?.id || day.weekdayId || `temp_${index}`,
//         name: translatedWeekdayName,
//         originalName: englishWeekdayName,
//       },
//       shiftTemplateBreaks: (day.shiftTemplateBreaks || []).map(
//         (breakItem: any, breakIndex: number) => ({
//           id: breakItem.id || `temp_break_${breakIndex}`,
//           name: breakItem.name || `Break ${breakIndex + 1}`,
//           startTime: breakItem.startTime,
//           endTime: breakItem.endTime,
//           isEndNextDay: breakItem.isEndNextDay || false,
//           shiftDayTemplateId: breakItem.shiftDayTemplateId || day.id,
//         }),
//       ),
//     };
//   }

//   /**
//    * Validate a complete shift day with its breaks
//    */
//   static validateShiftDay(
//     day: any,
//     dayIndex: number,
//     options: ShiftValidationOptions = {},
//   ): ValidationError[] {
//     const errors: ValidationError[] = [];
//     const opts = { ...this.DEFAULT_OPTIONS, ...options };
//     const locale = opts.locale;
//     const normalizedDay = this.normalizeDay(day, dayIndex, locale);

//     if (normalizedDay.isDeleted) {
//       return errors;
//     }

//     const baseMetadata = {
//       dayId: normalizedDay.id,
//       dayIndex,
//       weekdayName: normalizedDay.weekday?.name || `Day ${dayIndex + 1}`,
//     };

//     if (!normalizedDay.startTime) {
//       console.warn("❌ Missing start time");
//       errors.push({
//         ...baseMetadata,
//         field: "startTime",
//         code: "MISSING_START_TIME",
//         message: this.getMessage(
//           locale,
//           "missingStartTime",
//           baseMetadata.weekdayName,
//         ),
//       });
//     }

//     if (!normalizedDay.endTime) {
//       console.warn("❌ Missing end time");
//       errors.push({
//         ...baseMetadata,
//         field: "endTime",
//         code: "MISSING_END_TIME",
//         message: this.getMessage(
//           locale,
//           "missingEndTime",
//           baseMetadata.weekdayName,
//         ),
//       });
//     }

//     if (!normalizedDay.startTime || !normalizedDay.endTime) {
//       return errors;
//     }

//     const durationMinutes = this.getDurationInMinutes(
//       normalizedDay.startTime,
//       normalizedDay.endTime,
//       normalizedDay.isEndNextDay,
//     );
//     const durationHours = durationMinutes / 60;

//     if (durationMinutes < 0) {
//       console.error(
//         `❌ END_TIME_BEFORE_START error detected! Duration: ${durationMinutes} minutes`,
//       );

//       errors.push({
//         ...baseMetadata,
//         field: "endTime",
//         code: "END_TIME_BEFORE_START",
//         message: this.getMessage(
//           locale,
//           "endTimeBeforeStart",
//           baseMetadata.weekdayName,
//         ),
//         details: {
//           startTime: normalizedDay.startTime,
//           endTime: normalizedDay.endTime,
//           isEndNextDay: normalizedDay.isEndNextDay,
//           durationMinutes,
//         },
//       });
//     }

//     if (durationMinutes > 0 && durationHours < opts.minShiftDurationHours!) {
//       console.warn(
//         `⚠️ SHIFT_TOO_SHORT: ${durationHours}h < ${opts.minShiftDurationHours}h`,
//       );
//       errors.push({
//         ...baseMetadata,
//         field: "duration",
//         code: "SHIFT_TOO_SHORT",
//         message: this.getMessage(
//           locale,
//           "shiftTooShort",
//           baseMetadata.weekdayName,
//           durationHours,
//           opts.minShiftDurationHours,
//         ),
//         details: { duration: durationHours, min: opts.minShiftDurationHours },
//       });
//     }

//     if (durationHours > opts.maxShiftDurationHours!) {
//       console.warn(
//         `⚠️ SHIFT_TOO_LONG: ${durationHours}h > ${opts.maxShiftDurationHours}h`,
//       );
//       errors.push({
//         ...baseMetadata,
//         field: "duration",
//         code: "SHIFT_TOO_LONG",
//         message: this.getMessage(
//           locale,
//           "shiftTooLong",
//           baseMetadata.weekdayName,
//           durationHours,
//           opts.maxShiftDurationHours,
//         ),
//         details: { duration: durationHours, max: opts.maxShiftDurationHours },
//       });
//     }

//     if (normalizedDay.shiftTemplateBreaks?.length && durationMinutes > 0) {
//       const breakErrors = this.validateBreaks(
//         normalizedDay,
//         dayIndex,
//         normalizedDay.startTime,
//         normalizedDay.endTime,
//         normalizedDay.isEndNextDay || false,
//         normalizedDay.shiftTemplateBreaks,
//         opts,
//       );
//       errors.push(...breakErrors);
//     }

//     console.groupEnd();
//     return errors;
//   }

//   static validateBreaks(
//     day: any,
//     dayIndex: number,
//     shiftStart: string | Date,
//     shiftEnd: string | Date,
//     isShiftOvernight: boolean,
//     breaks: any[],
//     options: ShiftValidationOptions = {},
//   ): ValidationError[] {
//     const errors: ValidationError[] = [];
//     const opts = { ...this.DEFAULT_OPTIONS, ...options };
//     const locale = opts.locale;

//     const shiftStartDate = this.toDate(shiftStart);
//     const shiftEndDate = this.toDate(shiftEnd);

//     // Extract shift time components
//     const shiftStartHours = shiftStartDate.getUTCHours();
//     const shiftStartMinutes = shiftStartDate.getUTCMinutes();
//     const shiftEndHours = shiftEndDate.getUTCHours();
//     const shiftEndMinutes = shiftEndDate.getUTCMinutes();

//     const shiftStartTotalMinutes = shiftStartHours * 60 + shiftStartMinutes;
//     let shiftEndTotalMinutes = shiftEndHours * 60 + shiftEndMinutes;

//     if (isShiftOvernight) {
//       shiftEndTotalMinutes += 24 * 60;
//     } else if (
//       shiftEndTotalMinutes < shiftStartTotalMinutes &&
//       shiftEndDate.getUTCDate() !== shiftStartDate.getUTCDate()
//     ) {
//       // Timezone shift detected for shift end
//       shiftEndTotalMinutes += 24 * 60;
//     }

//     // Process breaks with same normalization logic
//     const processedBreaks = breaks.map((breakItem, idx) => {
//       const breakStartDate = this.toDate(breakItem.startTime);
//       const breakEndDate = this.toDate(breakItem.endTime);

//       const breakStartMinutes =
//         breakStartDate.getUTCHours() * 60 + breakStartDate.getUTCMinutes();
//       let breakEndMinutes =
//         breakEndDate.getUTCHours() * 60 + breakEndDate.getUTCMinutes();

//       const breakIsEndNextDay = breakItem.isEndNextDay || false;

//       // Special handling: If break end time is on same UTC day but earlier than start time
//       // and not marked as overnight, it might be a data issue where end time should be next day
//       if (
//         !breakIsEndNextDay &&
//         breakEndMinutes < breakStartMinutes &&
//         breakEndDate.getUTCDate() === breakStartDate.getUTCDate()
//       ) {
//         breakEndMinutes += 24 * 60;
//       }
//       // Normalize break end time for timezone shifts (end on next UTC day but flag false)
//       else if (
//         !breakIsEndNextDay &&
//         breakEndMinutes < breakStartMinutes &&
//         breakEndDate.getUTCDate() !== breakStartDate.getUTCDate()
//       ) {
//         breakEndMinutes += 24 * 60;
//       }
//       // Overnight break with flag true
//       else if (breakIsEndNextDay) {
//         breakEndMinutes += 24 * 60;
//       }

//       const breakDuration = breakEndMinutes - breakStartMinutes;

//       // Additional validation: warn if duration is suspiciously long (> 24 hours)
//       if (breakDuration > 24 * 60) {
//         console.warn(
//           `  ⚠️ Suspiciously long break duration: ${breakDuration / 60} hours`,
//         );
//       }

//       return {
//         ...breakItem,
//         _normalizedStartMinutes: breakStartMinutes,
//         _normalizedEndMinutes: breakEndMinutes,
//         _normalizedDuration: breakDuration,
//       };
//     });

//     // Sort breaks by normalized start time
//     const sortedBreaks = [...processedBreaks].sort(
//       (a, b) => a._normalizedStartMinutes - b._normalizedStartMinutes,
//     );

//     for (let i = 0; i < sortedBreaks.length; i++) {
//       const breakItem = sortedBreaks[i];

//       console.group(`Break ${i}: ${breakItem.name || "Unnamed"}`);

//       const breakMetadata = {
//         dayId: day.id,
//         dayIndex,
//         breakId: breakItem.id,
//         breakIndex: i,
//         weekdayName: day.weekday?.name || `Day ${dayIndex + 1}`,
//         breakName: breakItem.name || `Break ${i + 1}`,
//       };

//       const breakStartMinutes = breakItem._normalizedStartMinutes;
//       const breakEndMinutes = breakItem._normalizedEndMinutes;
//       const breakDurationMinutes = breakItem._normalizedDuration;

//       // Validation 1: Break end must be after break start
//       if (breakDurationMinutes <= 0) {
//         console.error(
//           `❌ BREAK_END_BEFORE_START: Break ends before or at start`,
//         );
//         errors.push({
//           ...breakMetadata,
//           field: `breaks[${i}]`,
//           code: "BREAK_END_BEFORE_START",
//           message: this.getMessage(
//             locale,
//             "breakEndBeforeStart",
//             breakMetadata.weekdayName,
//             breakMetadata.breakName,
//           ),
//           details: {
//             startTime: breakItem.startTime,
//             endTime: breakItem.endTime,
//             isEndNextDay: breakItem.isEndNextDay,
//             duration: breakDurationMinutes,
//           },
//         });
//       }

//       // Validation 2: Break duration minimum (only if duration is positive)
//       if (
//         breakDurationMinutes > 0 &&
//         breakDurationMinutes < opts.minBreakDurationMinutes!
//       ) {
//         console.warn(
//           `⚠️ BREAK_TOO_SHORT: ${breakDurationMinutes}m < ${opts.minBreakDurationMinutes}m`,
//         );
//         errors.push({
//           ...breakMetadata,
//           field: `breaks[${i}]`,
//           code: "BREAK_TOO_SHORT",
//           message: this.getMessage(
//             locale,
//             "breakTooShort",
//             breakMetadata.weekdayName,
//             breakMetadata.breakName,
//             breakDurationMinutes,
//             opts.minBreakDurationMinutes,
//           ),
//           details: {
//             duration: breakDurationMinutes,
//             min: opts.minBreakDurationMinutes,
//           },
//         });
//       }

//       // Validation 3: Break duration maximum
//       const breakDurationHours = breakDurationMinutes / 60;
//       if (
//         breakDurationMinutes > 0 &&
//         breakDurationHours > opts.maxBreakDurationHours!
//       ) {
//         console.warn(
//           `⚠️ BREAK_TOO_LONG: ${breakDurationHours}h > ${opts.maxBreakDurationHours}h`,
//         );
//         errors.push({
//           ...breakMetadata,
//           field: `breaks[${i}]`,
//           code: "BREAK_TOO_LONG",
//           message: this.getMessage(
//             locale,
//             "breakTooLong",
//             breakMetadata.weekdayName,
//             breakMetadata.breakName,
//             breakDurationHours,
//             opts.maxBreakDurationHours,
//           ),
//           details: {
//             duration: breakDurationHours,
//             max: opts.maxBreakDurationHours,
//           },
//         });
//       }

//       // Validation 4: Break starts after shift start (only if shift times are normalized)
//       if (
//         shiftStartTotalMinutes !== undefined &&
//         breakStartMinutes < shiftStartTotalMinutes
//       ) {
//         console.warn(
//           `⚠️ BREAK_STARTS_BEFORE_SHIFT: ${breakStartMinutes} < ${shiftStartTotalMinutes}`,
//         );
//         errors.push({
//           ...breakMetadata,
//           field: `breaks[${i}]`,
//           code: "BREAK_STARTS_BEFORE_SHIFT",
//           message: this.getMessage(
//             locale,
//             "breakStartsBeforeShift",
//             breakMetadata.weekdayName,
//             breakMetadata.breakName,
//           ),
//         });
//       }

//       // Validation 5: Break ends before shift end (only if shift times are normalized)
//       if (
//         shiftEndTotalMinutes !== undefined &&
//         breakEndMinutes > shiftEndTotalMinutes
//       ) {
//         console.warn(
//           `⚠️ BREAK_ENDS_AFTER_SHIFT: ${breakEndMinutes} > ${shiftEndTotalMinutes}`,
//         );
//         errors.push({
//           ...breakMetadata,
//           field: `breaks[${i}]`,
//           code: "BREAK_ENDS_AFTER_SHIFT",
//           message: this.getMessage(
//             locale,
//             "breakEndsAfterShift",
//             breakMetadata.weekdayName,
//             breakMetadata.breakName,
//           ),
//         });
//       }

//       // Validation 6: No overlap with previous break
//       if (opts.enforceBreakOrder && i > 0) {
//         const prevBreak = sortedBreaks[i - 1];
//         const prevBreakEndMinutes = prevBreak._normalizedEndMinutes;

//         if (breakStartMinutes < prevBreakEndMinutes) {
//           console.warn(
//             `⚠️ BREAKS_OVERLAP: Break starts at ${breakStartMinutes}, previous ends at ${prevBreakEndMinutes}`,
//           );
//           errors.push({
//             ...breakMetadata,
//             field: `breaks[${i}]`,
//             code: "BREAKS_OVERLAP",
//             message: this.getMessage(
//               locale,
//               "breaksOverlap",
//               breakMetadata.weekdayName,
//               breakMetadata.breakName,
//               prevBreak.name,
//             ),
//           });
//         }
//       }

//       console.groupEnd();
//     }

//     console.groupEnd();
//     return errors;
//   }
//   /**
//    * Validate time consistency across multiple days
//    */
//   static validateScheduleConsistency(
//     days: any[],
//     options: ShiftValidationOptions = {},
//   ): ValidationError[] {
//     const errors: ValidationError[] = [];
//     const opts = { ...this.DEFAULT_OPTIONS, ...options };
//     const locale = opts.locale;

//     if (!days || days.length === 0) {
//       console.warn("❌ EMPTY_SCHEDULE: No days configured");
//       errors.push({
//         field: "schedule",
//         code: "EMPTY_SCHEDULE",
//         message: this.getMessage(locale, "emptySchedule"),
//       });
//       console.groupEnd();
//       return errors;
//     }

//     const weekdayMap = new Map<
//       string,
//       { id: string; name: string; index: number }
//     >();
//     for (let i = 0; i < days.length; i++) {
//       const day = days[i];

//       if (day.isDeleted) {
//         continue;
//       }

//       const englishWeekdayName =
//         day.weekday?.name || day.weekdayName || `Day ${i + 1}`;
//       const weekdayName = this.getTranslatedWeekday(locale, englishWeekdayName);
//       const weekdayId = day.weekday?.id || day.weekdayId || `temp_${i}`;

//       if (weekdayMap.has(weekdayId)) {
//         const existing = weekdayMap.get(weekdayId)!;
//         console.warn(
//           `⚠️ DUPLICATE_WEEKDAY: ${weekdayName} appears at indices ${existing.index} and ${i}`,
//         );
//         errors.push({
//           field: "weekday",
//           code: "DUPLICATE_WEEKDAY",
//           message: this.getMessage(
//             locale,
//             "duplicateWeekday",
//             weekdayName,
//             existing.index + 1,
//             i + 1,
//           ),
//           dayId: day.id,
//           dayIndex: i,
//           weekdayName: weekdayName,
//           details: {
//             existingDayId: existing.id,
//             existingDayIndex: existing.index,
//             duplicateDayId: day.id,
//             duplicateDayIndex: i,
//             weekdayName: weekdayName,
//           },
//         });
//       } else {
//         weekdayMap.set(weekdayId, {
//           id: day.id,
//           name: weekdayName,
//           index: i,
//         });
//       }
//     }

//     for (let i = 0; i < days.length; i++) {
//       const dayErrors = this.validateShiftDay(days[i], i, opts);
//       errors.push(...dayErrors);
//     }

//     return errors;
//   }

//   /**
//    * Quick validation for a single time pair
//    */
//   static validateTimePair(
//     startTime: string | Date,
//     endTime: string | Date,
//     isEndNextDay: boolean,
//     allowZeroDuration = false,
//   ): { isValid: boolean; message?: string; durationMinutes: number } {
//     if (!startTime || !endTime) {
//       console.warn("❌ Missing time values");
//       console.groupEnd();
//       return {
//         isValid: false,
//         message: "Missing time values",
//         durationMinutes: 0,
//       };
//     }

//     const durationMinutes = this.getDurationInMinutes(
//       startTime,
//       endTime,
//       isEndNextDay,
//     );

//     if (durationMinutes < 0) {
//       console.error("❌ Invalid: End time before start time");
//       console.groupEnd();
//       return {
//         isValid: false,
//         message:
//           'End time cannot be before start time without "Overnight" flag',
//         durationMinutes,
//       };
//     }

//     if (durationMinutes === 0 && !allowZeroDuration) {
//       console.warn("❌ Invalid: Start and end times are the same");

//       return {
//         isValid: false,
//         message: "Start and end times cannot be the same",
//         durationMinutes,
//       };
//     }

//     return { isValid: true, durationMinutes };
//   }

//   /**
//    * Format validation errors for user display
//    */
//   static formatErrors(errors: ValidationError[]): string {
//     if (errors.length === 0) return "";
//     return errors.map((error) => `• ${error.message}`).join("\n");
//   }

//   /**
//    * Format errors grouped by day
//    */
//   static formatErrorsByDay(
//     errors: ValidationError[],
//   ): Map<string, ValidationError[]> {
//     const grouped = new Map<string, ValidationError[]>();

//     errors.forEach((error) => {
//       const key = error.dayId || "general";
//       if (!grouped.has(key)) {
//         grouped.set(key, []);
//       }
//       grouped.get(key)!.push(error);
//     });

//     return grouped;
//   }

//   /**
//    * Check if validation passed
//    */
//   static isValid(errors: ValidationError[]): boolean {
//     return errors.length === 0;
//   }

//   /**
//    * Get errors for a specific day
//    */
//   static getErrorsForDay(
//     errors: ValidationError[],
//     dayId: string,
//   ): ValidationError[] {
//     return errors.filter((error) => error.dayId === dayId);
//   }

//   /**
//    * Get errors for a specific break
//    */
//   static getErrorsForBreak(
//     errors: ValidationError[],
//     breakId: string,
//   ): ValidationError[] {
//     return errors.filter((error) => error.breakId === breakId);
//   }
// }

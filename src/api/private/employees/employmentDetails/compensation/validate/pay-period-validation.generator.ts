// // pay-period-validation.generator.ts

// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from '../../../../components/notifications/getProcessor/notification-processor.service';

// export type Locale = 'en' | 'ar' | 'fr' | 'de' | 'tr' | 'es';

// export interface PayPeriodValidationMetadata extends NotificationMetadata {
//   issueType?: 'GAP' | 'OVERLAP' | 'ZERO_DURATION' | 'DATE_ORDER';
//   periodNumber?: number;
//   expectedDate?: string;
//   actualDate?: string;
//   durationDays?: number;
//   periodCount?: number;
//   issueCount?: number;
//   wageSystem?: string;
//   summary?: boolean;
// }

// export class PayPeriodValidationMessageGenerator implements MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: PayPeriodValidationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string } {
//     const {
//       issueType,
//       periodNumber,
//       issueCount,
//       periodCount,
//       expectedDate,
//       actualDate,
//       durationDays,
//       wageSystem,
//       summary,
//     } = metadata;

//     // Format dates if provided
//     const formatDate = (dateString?: string) => {
//       if (!dateString) return '';
//       const date = new Date(dateString);
//       return options?.timezone
//         ? date.toLocaleDateString('en-US', { timeZone: options.timezone })
//         : date.toLocaleDateString();
//     };

//     const formattedExpectedDate = formatDate(expectedDate);
//     const formattedActualDate = formatDate(actualDate);

//     // 👇 Strongly typed i18n messages
//     const messages: Record<
//       Locale,
//       {
//         validation: {
//           [key: string]: { title: string; body: string };
//         };
//         summary: {
//           [key: string]: string;
//         };
//         common: {
//           [key: string]: string;
//         };
//       }
//     > = {
//       en: {
//         validation: {
//           GAP: {
//             title: 'Pay Period Gap',
//             body: `Gap found${
//               periodNumber ? ` after period ${periodNumber}` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Expected: ${formattedExpectedDate}, Actual: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'Pay Period Overlap',
//             body: `Overlap between period ${periodNumber} and ${
//               (periodNumber || 0) + 1
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Expected end: ${formattedExpectedDate}, Actual start: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'Zero Duration Period',
//             body: `Period ${periodNumber} has zero duration (0 days)${
//               wageSystem ? ` for ${wageSystem} system` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: 'Date Order Issue',
//             body: `Period ${periodNumber} ends before it starts${
//               durationDays ? ` (${durationDays} days)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'No active pay periods found',
//           VALID: 'All periods are valid and contiguous',
//           ISSUES_FOUND: `Found ${issueCount || 0} validation issues`,
//         },
//         common: {
//           PERIOD: 'period',
//           PERIODS: 'periods',
//           EXPECTED: 'Expected',
//           ACTUAL: 'Actual',
//         },
//       },
//       ar: {
//         validation: {
//           GAP: {
//             title: 'فجوة في فترة الدفع',
//             body: `تم العثور على فجوة${
//               periodNumber ? ` بعد الفترة ${periodNumber}` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` المتوقع: ${formattedExpectedDate}، الفعلي: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'تداخل في فترات الدفع',
//             body: `تداخل بين الفترة ${periodNumber} والفترة ${
//               (periodNumber || 0) + 1
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` النهاية المتوقعة: ${formattedExpectedDate}، البداية الفعلية: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'فترة بدون مدة',
//             body: `الفترة ${periodNumber} ليس لها مدة (0 أيام)${
//               wageSystem ? ` لنظام ${wageSystem}` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: 'مشكلة في ترتيب التواريخ',
//             body: `الفترة ${periodNumber} تنتهي قبل أن تبدأ${
//               durationDays ? ` (${durationDays} أيام)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'لم يتم العثور على فترات دفع نشطة',
//           VALID: 'جميع الفترات صالحة ومتتالية',
//           ISSUES_FOUND: `تم العثور على ${issueCount || 0} مشاكل في التحقق`,
//         },
//         common: {
//           PERIOD: 'فترة',
//           PERIODS: 'فترات',
//           EXPECTED: 'المتوقع',
//           ACTUAL: 'الفعلي',
//         },
//       },
//       fr: {
//         validation: {
//           GAP: {
//             title: 'Écart de période de paie',
//             body: `Écart trouvé${
//               periodNumber ? ` après la période ${periodNumber}` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Attendu: ${formattedExpectedDate}, Réel: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'Chevauchement de période',
//             body: `Chevauchement entre la période ${periodNumber} et ${
//               (periodNumber || 0) + 1
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Fin attendue: ${formattedExpectedDate}, Début réel: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'Période sans durée',
//             body: `La période ${periodNumber} a une durée nulle (0 jours)${
//               wageSystem ? ` pour le système ${wageSystem}` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: "Problème d'ordre des dates",
//             body: `La période ${periodNumber} se termine avant de commencer${
//               durationDays ? ` (${durationDays} jours)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'Aucune période de paie active trouvée',
//           VALID: 'Toutes les périodes sont valides et contiguës',
//           ISSUES_FOUND: `${issueCount || 0} problèmes de validation trouvés`,
//         },
//         common: {
//           PERIOD: 'période',
//           PERIODS: 'périodes',
//           EXPECTED: 'Attendu',
//           ACTUAL: 'Réel',
//         },
//       },
//       de: {
//         validation: {
//           GAP: {
//             title: 'Lücke in der Zahlungsperiode',
//             body: `Lücke gefunden${
//               periodNumber ? ` nach Periode ${periodNumber}` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Erwartet: ${formattedExpectedDate}, Tatsächlich: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'Überlappung der Zahlungsperioden',
//             body: `Überlappung zwischen Periode ${periodNumber} und ${
//               (periodNumber || 0) + 1
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Erwartetes Ende: ${formattedExpectedDate}, Tatsächlicher Beginn: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'Null-Dauer-Periode',
//             body: `Periode ${periodNumber} hat Null-Dauer (0 Tage)${
//               wageSystem ? ` für ${wageSystem}-System` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: 'Datumsreihenfolge Problem',
//             body: `Periode ${periodNumber} endet bevor sie beginnt${
//               durationDays ? ` (${durationDays} Tage)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'Keine aktiven Zahlungsperioden gefunden',
//           VALID: 'Alle Perioden sind gültig und fortlaufend',
//           ISSUES_FOUND: `${issueCount || 0} Validierungsprobleme gefunden`,
//         },
//         common: {
//           PERIOD: 'Periode',
//           PERIODS: 'Perioden',
//           EXPECTED: 'Erwartet',
//           ACTUAL: 'Tatsächlich',
//         },
//       },
//       tr: {
//         validation: {
//           GAP: {
//             title: 'Ödeme Dönemi Boşluğu',
//             body: `Boşluk bulundu${
//               periodNumber ? ` ${periodNumber}. dönemden sonra` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Beklenen: ${formattedExpectedDate}, Gerçek: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'Ödeme Dönemi Çakışması',
//             body: `${periodNumber}. ve ${
//               (periodNumber || 0) + 1
//             }. dönemler arasında çakışma.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Beklenen bitiş: ${formattedExpectedDate}, Gerçek başlangıç: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'Sıfır Süreli Dönem',
//             body: `${periodNumber}. dönem sıfır süreye sahip (0 gün)${
//               wageSystem ? ` ${wageSystem} sistemi için` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: 'Tarih Sırası Sorunu',
//             body: `${periodNumber}. dönem başlamadan bitiyor${
//               durationDays ? ` (${durationDays} gün)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'Aktif ödeme dönemi bulunamadı',
//           VALID: 'Tüm dönemler geçerli ve ardışık',
//           ISSUES_FOUND: `${issueCount || 0} doğrulama sorunu bulundu`,
//         },
//         common: {
//           PERIOD: 'dönem',
//           PERIODS: 'dönemler',
//           EXPECTED: 'Beklenen',
//           ACTUAL: 'Gerçek',
//         },
//       },
//       es: {
//         validation: {
//           GAP: {
//             title: 'Brecha en período de pago',
//             body: `Brecha encontrada${
//               periodNumber ? ` después del período ${periodNumber}` : ''
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Esperado: ${formattedExpectedDate}, Actual: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           OVERLAP: {
//             title: 'Superposición de períodos',
//             body: `Superposición entre período ${periodNumber} y ${
//               (periodNumber || 0) + 1
//             }.${
//               formattedExpectedDate && formattedActualDate
//                 ? ` Fin esperado: ${formattedExpectedDate}, Inicio real: ${formattedActualDate}`
//                 : ''
//             }`,
//           },
//           ZERO_DURATION: {
//             title: 'Período sin duración',
//             body: `El período ${periodNumber} tiene duración cero (0 días)${
//               wageSystem ? ` para sistema ${wageSystem}` : ''
//             }.`,
//           },
//           DATE_ORDER: {
//             title: 'Problema de orden de fechas',
//             body: `El período ${periodNumber} termina antes de comenzar${
//               durationDays ? ` (${durationDays} días)` : ''
//             }.`,
//           },
//         },
//         summary: {
//           NO_PERIODS: 'No se encontraron períodos de pago activos',
//           VALID: 'Todos los períodos son válidos y contiguos',
//           ISSUES_FOUND: `Se encontraron ${
//             issueCount || 0
//           } problemas de validación`,
//         },
//         common: {
//           PERIOD: 'período',
//           PERIODS: 'períodos',
//           EXPECTED: 'Esperado',
//           ACTUAL: 'Actual',
//         },
//       },
//     };

//     // ✅ Always fallback to English if locale not found
//     const localeMessages = messages[locale] || messages.en;

//     // If generating validation summary
//     if (metadata.summary) {
//       const summaryKey =
//         issueCount === 0
//           ? 'VALID'
//           : periodCount === 0
//           ? 'NO_PERIODS'
//           : 'ISSUES_FOUND';
//       return {
//         title: 'Pay Period Validation',
//         body: localeMessages.summary[summaryKey],
//       };
//     }

//     // If generating specific issue message
//     if (issueType) {
//       const issueMessages =
//         localeMessages.validation[issueType] ||
//         localeMessages.validation['GAP'];
//       return issueMessages;
//     }

//     // Fallback to generic message
//     return {
//       title: 'Pay Period Validation',
//       body: localeMessages.summary['ISSUES_FOUND'],
//     };
//   }
// }

// // backend/utils/payScheduleLocalization.ts
// import { Locale as LocaleType } from '../../components/notifications/getProcessor/shift-attendance.generator';

// export type Locale = LocaleType;

// // -------------------------
// // Locale helpers
// // -------------------------
// export function isLocale(value: string): value is Locale {
//   return ['en', 'ar', 'fr', 'de', 'tr', 'es'].includes(value as Locale);
// }

// export function getSafeLocale(localeString?: string): Locale {
//   if (!localeString) return 'en';
//   return isLocale(localeString) ? localeString : 'en';
// }

// // -------------------------
// // Types
// // -------------------------
// export interface LocalizedPaySchedule {
//   id: string;
//   branchId: string;
//   compensationCycle: string;
//   createdAt: string;
//   customPattern: string | null;
//   description: string;
//   frequency: number;
//   name: string;
//   wageSystem: string;
//   paymentDay: number | null;
//   updatedAt: string;
// }

// // -------------------------
// // Date / day formatting
// // -------------------------
// function getLocalizedWeekdayName(dayNumber: number, locale: Locale): string {
//   const weekdayNames: Record<Locale, Record<number, string>> = {
//     en: {
//       1: 'Monday',
//       2: 'Tuesday',
//       3: 'Wednesday',
//       4: 'Thursday',
//       5: 'Friday',
//       6: 'Saturday',
//       7: 'Sunday',
//     },
//     ar: {
//       1: 'الإثنين',
//       2: 'الثلاثاء',
//       3: 'الأربعاء',
//       4: 'الخميس',
//       5: 'الجمعة',
//       6: 'السبت',
//       7: 'الأحد',
//     },
//     fr: {
//       1: 'Lundi',
//       2: 'Mardi',
//       3: 'Mercredi',
//       4: 'Jeudi',
//       5: 'Vendredi',
//       6: 'Samedi',
//       7: 'Dimanche',
//     },
//     de: {
//       1: 'Montag',
//       2: 'Dienstag',
//       3: 'Mittwoch',
//       4: 'Donnerstag',
//       5: 'Freitag',
//       6: 'Samstag',
//       7: 'Sonntag',
//     },
//     tr: {
//       1: 'Pazartesi',
//       2: 'Salı',
//       3: 'Çarşamba',
//       4: 'Perşembe',
//       5: 'Cuma',
//       6: 'Cumartesi',
//       7: 'Pazar',
//     },
//     es: {
//       1: 'Lunes',
//       2: 'Martes',
//       3: 'Miércoles',
//       4: 'Jueves',
//       5: 'Viernes',
//       6: 'Sábado',
//       7: 'Domingo',
//     },
//   };

//   return weekdayNames[locale]?.[dayNumber] || `${dayNumber}`;
// }

// function getOrdinalSuffix(day: number): string {
//   if (day >= 11 && day <= 13) return 'th';
//   switch (day % 10) {
//     case 1:
//       return 'st';
//     case 2:
//       return 'nd';
//     case 3:
//       return 'rd';
//     default:
//       return 'th';
//   }
// }

// function formatDayNumber(day: number, locale: Locale): string {
//   if (locale === 'en') {
//     return `${day}${getOrdinalSuffix(day)}`;
//   }
//   // Regular Arabic numerals (1, 2, 3) for all other languages including Arabic
//   return day.toString();
// }

// function joinDays(days: number[], locale: Locale): string {
//   if (locale === 'ar') {
//     // Arabic uses "و" for "and"
//     return days.map((d) => formatDayNumber(d, locale)).join(' و ');
//   }

//   if (days.length === 2) {
//     return `${formatDayNumber(days[0], locale)} and ${formatDayNumber(
//       days[1],
//       locale
//     )}`;
//   }

//   return days.map((d) => formatDayNumber(d, locale)).join(', ');
// }

// // -------------------------
// // Main localization
// // -------------------------
// export function localizePaySchedule(
//   schedule: any,
//   locale: Locale
// ): LocalizedPaySchedule {
//   const { compensationCycle, wageSystem, paymentDay, customPattern, name } =
//     schedule;

//   const result = { ...schedule };

//   const isDefaultSchedule = [
//     'Weekly (Hourly)',
//     'Biweekly (Hourly)',
//     'Monthly (Hourly)',
//     'Monthly (Salary)',
//   ].includes(name);

//   if (isDefaultSchedule) {
//     // Localize name
//     const nameMap: Record<string, string> = {
//       'Weekly (Hourly)': getWeeklyHourlyName(locale),
//       'Biweekly (Hourly)': getBiweeklyHourlyName(locale),
//       'Monthly (Hourly)': getMonthlyHourlyName(locale),
//       'Monthly (Salary)': getMonthlySalaryName(locale),
//     };

//     result.name = nameMap[name] || name;

//     switch (true) {
//       case compensationCycle === 'WEEKLY' && wageSystem === 'HOURLY': {
//         result.description = getWeeklyDescription(paymentDay, locale);
//         break;
//       }

//       case compensationCycle === 'BIWEEKLY' && wageSystem === 'HOURLY': {
//         const days = customPattern
//           ? customPattern.split(',').map((d: string) => parseInt(d.trim(), 10))
//           : [];
//         result.description = getBiweeklyDescription(days, locale);
//         break;
//       }

//       case compensationCycle === 'MONTHLY' && wageSystem === 'HOURLY': {
//         result.description = getMonthlyHourlyDescription(paymentDay, locale);
//         break;
//       }

//       case compensationCycle === 'CUSTOM' && wageSystem === 'SALARY': {
//         result.description = getMonthlySalaryDescription(paymentDay, locale);
//         break;
//       }
//     }
//   }

//   return result;
// }

// // -------------------------
// // Names (Formal HR)
// // -------------------------
// function getWeeklyHourlyName(locale: Locale): string {
//   const names = {
//     en: 'Weekly (Hourly)',
//     ar: 'أسبوعي (بالساعة)',
//     fr: 'Hebdomadaire (Horaire)',
//     de: 'Wöchentlich (Stundenbasis)',
//     tr: 'Haftalık (Saatlik)',
//     es: 'Semanal (Por horas)',
//   };
//   return names[locale] || names.en;
// }

// function getBiweeklyHourlyName(locale: Locale): string {
//   const names = {
//     en: 'Biweekly (Hourly)',
//     ar: 'كل أسبوعين (بالساعة)',
//     fr: 'Bimensuel (Horaire)',
//     de: 'Zweiwöchentlich (Stundenbasis)',
//     tr: 'İki Haftada Bir (Saatlik)',
//     es: 'Quincenal (Por horas)',
//   };
//   return names[locale] || names.en;
// }

// function getMonthlyHourlyName(locale: Locale): string {
//   const names = {
//     en: 'Monthly (Hourly)',
//     ar: 'شهري (بالساعة)',
//     fr: 'Mensuel (Horaire)',
//     de: 'Monatlich (Stundenbasis)',
//     tr: 'Aylık (Saatlik)',
//     es: 'Mensual (Por horas)',
//   };
//   return names[locale] || names.en;
// }

// function getMonthlySalaryName(locale: Locale): string {
//   const names = {
//     en: 'Monthly (Salary)',
//     ar: 'شهري (مرتب)',
//     fr: 'Mensuel (Salaire)',
//     de: 'Monatlich (Gehalt)',
//     tr: 'Aylık (Maaş)',
//     es: 'Mensual (Salario)',
//   };
//   return names[locale] || names.en;
// }

// // -------------------------
// // Descriptions (Formal HR)
// // -------------------------
// function getWeeklyDescription(
//   paymentDay: number | null,
//   locale: Locale
// ): string {
//   const dayName = paymentDay
//     ? getLocalizedWeekdayName(paymentDay, locale)
//     : getLocalizedWeekdayName(5, locale); // Default to Friday

//   const descriptions = {
//     en: `Paid every ${dayName} for hours worked during the previous week.`,
//     ar: `يتم صرف الأجور كل ${dayName} عن ساعات العمل خلال الأسبوع السابق.`,
//     fr: `Payé chaque ${dayName} pour les heures travaillées durant la semaine précédente.`,
//     de: `Zahlung jeden ${dayName} für die in der vorherigen Woche geleisteten Arbeitsstunden.`,
//     tr: `Önceki hafta çalışılan saatler için her ${dayName} ödeme yapılır.`,
//     es: `Pagado cada ${dayName} por las horas trabajadas durante la semana anterior.`,
//   };
//   return descriptions[locale] || descriptions.en;
// }

// function getBiweeklyDescription(days: number[], locale: Locale): string {
//   const dayString = joinDays(days, locale);

//   const descriptions = {
//     en: `Paid on the ${dayString} of each month for hours worked in the previous two weeks.`,
//     ar: `يتم صرف الأجور يومي ${dayString} من كل شهر، عن ساعات العمل خلال الأسبوعين السابقين.`,
//     fr: `Payé le ${dayString} de chaque mois pour les heures travaillées durant les deux semaines précédentes.`,
//     de: `Zahlung am ${dayString} jedes Monats für die Arbeitsstunden der vorherigen zwei Wochen.`,
//     tr: `Önceki iki haftada çalışılan saatler için her ayın ${dayString}'ünde ödeme yapılır.`,
//     es: `Pagado el ${dayString} de cada mes por las horas trabajadas durante las dos semanas anteriores.`,
//   };
//   return descriptions[locale] || descriptions.en;
// }

// function getMonthlyHourlyDescription(
//   paymentDay: number | null,
//   locale: Locale
// ): string {
//   const day = paymentDay ?? 30;
//   const formattedDay = formatDayNumber(day, locale);

//   const descriptions = {
//     en: `Paid on the ${formattedDay} of each month for all hours worked during the month.`,
//     ar: `يتم صرف الأجور يوم ${formattedDay} من كل شهر عن جميع ساعات العمل خلال الشهر.`,
//     fr: `Payé le ${formattedDay} de chaque mois pour toutes les heures travaillées durant le mois.`,
//     de: `Zahlung am ${formattedDay} jedes Monats für alle im Monat geleisteten Arbeitsstunden.`,
//     tr: `Ay boyunca çalışılan tüm saatler için her ayın ${formattedDay}'ünde ödeme yapılır.`,
//     es: `Pagado el ${formattedDay} de cada mes por todas las horas trabajadas durante el mes.`,
//   };
//   return descriptions[locale] || descriptions.en;
// }

// function getMonthlySalaryDescription(
//   paymentDay: number | null,
//   locale: Locale
// ): string {
//   const day = paymentDay ?? 5;
//   const formattedDay = formatDayNumber(day, locale);

//   const descriptions = {
//     en: `Paid on the ${formattedDay} of each month for the previous month.`,
//     ar: `يتم صرف الراتب يوم ${formattedDay} من كل شهر عن الشهر السابق.`,
//     fr: `Payé le ${formattedDay} de chaque mois pour le mois précédent.`,
//     de: `Zahlung am ${formattedDay} jedes Monats für den vorherigen Monat.`,
//     tr: `Önceki ay için her ayın ${formattedDay}'ünde ödeme yapılır.`,
//     es: `Pagado el ${formattedDay} de cada mes por el mes anterior.`,
//   };
//   return descriptions[locale] || descriptions.en;
// }

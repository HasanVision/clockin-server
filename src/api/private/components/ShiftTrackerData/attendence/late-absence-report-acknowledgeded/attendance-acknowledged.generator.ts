// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from '../../../notifications/getProcessor/notification-processor.service';
// import { Locale } from '../../../notifications/getProcessor/shift-attendance.generator';

// export class AttendanceAcknowledgedMessageGenerator
//   implements MessageGenerator
// {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string } {
//     const { managerName, originalAction, managerNote } = metadata;

//     const actionDisplayNames = {
//       en: { LATE: 'late arrival', ABSENCE: 'absence' },
//       ar: { LATE: 'التأخر', ABSENCE: 'الغياب' },
//       fr: { LATE: 'retard', ABSENCE: 'absence' },
//       de: { LATE: 'Verspätung', ABSENCE: 'Abwesenheit' },
//       tr: { LATE: 'geç kalma', ABSENCE: 'devamsızlık' },
//       es: { LATE: 'llegada tarde', ABSENCE: 'ausencia' },
//     };

//     const messages: Record<Locale, { title: string; body: string }> = {
//       en: {
//         title: 'Report Acknowledged',
//         body: `${managerName} has acknowledged your ${
//           actionDisplayNames.en[
//             originalAction as keyof typeof actionDisplayNames.en
//           ] || 'report'
//         }${managerNote ? `. Note: ${managerNote}` : ''}`,
//       },
//       ar: {
//         title: 'تم تأكيد التقرير',
//         body: `${managerName} قام بتأكيد ${
//           actionDisplayNames.ar[
//             originalAction as keyof typeof actionDisplayNames.ar
//           ] || 'تقريرك'
//         }${managerNote ? `. ملاحظة: ${managerNote}` : ''}`,
//       },
//       fr: {
//         title: 'Rapport Confirmé',
//         body: `${managerName} a confirmé votre ${
//           actionDisplayNames.fr[
//             originalAction as keyof typeof actionDisplayNames.fr
//           ] || 'rapport'
//         }${managerNote ? `. Note : ${managerNote}` : ''}`,
//       },
//       de: {
//         title: 'Bericht Bestätigt',
//         body: `${managerName} hat Ihren ${
//           actionDisplayNames.de[
//             originalAction as keyof typeof actionDisplayNames.de
//           ] || 'Bericht'
//         } bestätigt${managerNote ? `. Notiz: ${managerNote}` : ''}`,
//       },
//       tr: {
//         title: 'Rapor Onaylandı',
//         body: `${managerName} ${
//           actionDisplayNames.tr[
//             originalAction as keyof typeof actionDisplayNames.tr
//           ] || 'raporunuzu'
//         } onayladı${managerNote ? `. Not: ${managerNote}` : ''}`,
//       },
//       es: {
//         title: 'Reporte Confirmado',
//         body: `${managerName} ha confirmado tu ${
//           actionDisplayNames.es[
//             originalAction as keyof typeof actionDisplayNames.es
//           ] || 'reporte'
//         }${managerNote ? `. Nota: ${managerNote}` : ''}`,
//       },
//     };

//     return messages[locale] || messages.en;
//   }
// }

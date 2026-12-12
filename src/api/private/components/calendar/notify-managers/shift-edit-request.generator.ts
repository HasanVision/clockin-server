// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from '../../notifications/getProcessor/notification-processor.service';
// import { Locale } from '../../notifications/getProcessor/shift-attendance.generator';

// export class ShiftEditRequestMessageGenerator implements MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string } {
//     const { employeeName, shiftDate, changeReason } = metadata;
//     const timezone = options?.timezone;

//     // Format the shift date for display
//     const formattedDate =
//       shiftDate && timezone
//         ? new Date(shiftDate).toLocaleDateString(locale, {
//             timeZone: timezone,
//             weekday: 'short',
//             year: 'numeric',
//             month: 'short',
//             day: 'numeric',
//           })
//         : shiftDate;

//     const messages: Record<Locale, { title: string; body: string }> = {
//       en: {
//         title: 'Shift Edit Request',
//         body: `${employeeName} has requested to edit their shift on ${formattedDate}. Reason: ${changeReason}`,
//       },
//       ar: {
//         title: 'طلب تعديل المناوبة',
//         body: `${employeeName} طلب تعديل مناوبته في ${formattedDate}. السبب: ${changeReason}`,
//       },
//       fr: {
//         title: 'Demande de Modification de Quart',
//         body: `${employeeName} a demandé à modifier son quart du ${formattedDate}. Raison : ${changeReason}`,
//       },
//       de: {
//         title: 'Schichtänderungsanfrage',
//         body: `${employeeName} hat eine Änderung seiner Schicht am ${formattedDate} beantragt. Grund: ${changeReason}`,
//       },
//       tr: {
//         title: 'Vardiya Düzenleme İsteği',
//         body: `${employeeName} ${formattedDate} tarihli vardiyasını düzenlemek istiyor. Sebep: ${changeReason}`,
//       },
//       es: {
//         title: 'Solicitud de Edición de Turno',
//         body: `${employeeName} ha solicitado editar su turno del ${formattedDate}. Motivo: ${changeReason}`,
//       },
//     };

//     return messages[locale] || messages.en;
//   }
// }

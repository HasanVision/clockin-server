// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from './notification-processor.service';

// export type Locale = 'en' | 'ar' | 'fr' | 'de' | 'tr' | 'es';

// export class ShiftAttendanceMessageGenerator implements MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string } {
//     const { employeeName, estimatedArrivalTime, reason, actionType } = metadata;
//     const timezone = options?.timezone;

//     // Format arrival time if provided
//     const arrivalTime =
//       estimatedArrivalTime && timezone
//         ? new Date(estimatedArrivalTime).toLocaleString('en-US', {
//             timeZone: timezone,
//             hour: '2-digit',
//             minute: '2-digit',
//           })
//         : undefined;

//     // 👇 Strongly typed i18n messages
//     const messages: Record<
//       Locale,
//       {
//         [key: string]: { title: string; body: string };
//       }
//     > = {
//       en: {
//         LATE: {
//           title: 'Late Arrival',
//           body: `${employeeName} will be late${
//             arrivalTime ? ` at ${arrivalTime}` : ''
//           }${reason ? `. Reason: ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'Absence Report',
//           body: `${employeeName} reported absence${
//             reason ? `. Reason: ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'Early Departure',
//           body: `${employeeName} is leaving early${
//             reason ? `. Reason: ${reason}` : ''
//           }`,
//         },
//       },
//       ar: {
//         LATE: {
//           title: 'تأخر في الوصول',
//           body: `${employeeName} سيتأخر${
//             arrivalTime ? ` الساعة ${arrivalTime}` : ''
//           }${reason ? `. السبب: ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'تقرير غياب',
//           body: `${employeeName} أبلغ عن غياب${
//             reason ? `. السبب: ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'مغادرة مبكرة',
//           body: `${employeeName} سيغادر مبكرًا${
//             reason ? `. السبب: ${reason}` : ''
//           }`,
//         },
//       },
//       fr: {
//         LATE: {
//           title: 'Retard',
//           body: `${employeeName} sera en retard${
//             arrivalTime ? ` à ${arrivalTime}` : ''
//           }${reason ? `. Raison : ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'Rapport d’absence',
//           body: `${employeeName} a signalé une absence${
//             reason ? `. Raison : ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'Départ anticipé',
//           body: `${employeeName} part plus tôt${
//             reason ? `. Raison : ${reason}` : ''
//           }`,
//         },
//       },
//       de: {
//         LATE: {
//           title: 'Verspätete Ankunft',
//           body: `${employeeName} kommt verspätet${
//             arrivalTime ? ` um ${arrivalTime}` : ''
//           }${reason ? `. Grund: ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'Abwesenheitsmeldung',
//           body: `${employeeName} hat Abwesenheit gemeldet${
//             reason ? `. Grund: ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'Früher Aufbruch',
//           body: `${employeeName} geht früher${
//             reason ? `. Grund: ${reason}` : ''
//           }`,
//         },
//       },
//       tr: {
//         LATE: {
//           title: 'Geç Gelme',
//           body: `${employeeName} geç gelecek${
//             arrivalTime ? ` saat ${arrivalTime}` : ''
//           }${reason ? `. Sebep: ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'Devamsızlık Bildirimi',
//           body: `${employeeName} devamsızlık bildirdi${
//             reason ? `. Sebep: ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'Erken Ayrılma',
//           body: `${employeeName} erken ayrılıyor${
//             reason ? `. Sebep: ${reason}` : ''
//           }`,
//         },
//       },
//       es: {
//         LATE: {
//           title: 'Llegada tarde',
//           body: `${employeeName} llegará tarde${
//             arrivalTime ? ` a las ${arrivalTime}` : ''
//           }${reason ? `. Motivo: ${reason}` : ''}`,
//         },
//         ABSENCE: {
//           title: 'Informe de ausencia',
//           body: `${employeeName} reportó ausencia${
//             reason ? `. Motivo: ${reason}` : ''
//           }`,
//         },
//         EARLY_DEPARTURE: {
//           title: 'Salida anticipada',
//           body: `${employeeName} se va antes${
//             reason ? `. Motivo: ${reason}` : ''
//           }`,
//         },
//       },
//     };

//     // ✅ Always fallback to English if locale not found
//     const localeMessages = messages[locale] || messages.en;

//     // ✅ Always fallback to LATE if actionType not found
//     const actionMessages =
//       localeMessages[actionType as keyof typeof localeMessages] ||
//       localeMessages['LATE'];

//     return actionMessages;
//   }
// }

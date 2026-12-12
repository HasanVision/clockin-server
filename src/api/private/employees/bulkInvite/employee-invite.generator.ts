// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from '../../components/notifications/getProcessor/notification-processor.service';
// import { Locale } from '../../components/notifications/getProcessor/shift-attendance.generator';

// export class EmployeeInviteMessageGenerator implements MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata
//   ): { title: string; body: string } {
//     const { businessName } = metadata;

//     const messages: Record<Locale, { title: string; body: string }> = {
//       en: {
//         title: 'Invitation to Join',
//         body: `You've been invited to join ${
//           businessName || 'our team'
//         }. Accept the invitation to get started.`,
//       },
//       ar: {
//         title: 'دعوة للانضمام',
//         body: `لقد تمت دعوتك للانضمام إلى ${
//           businessName || 'فريقنا'
//         }. قم بقبول الدعوة للبدء.`,
//       },
//       fr: {
//         title: 'Invitation à rejoindre',
//         body: `Vous avez été invité(e) à rejoindre ${
//           businessName || 'notre équipe'
//         }. Acceptez l’invitation pour commencer.`,
//       },
//       de: {
//         title: 'Einladung zum Beitritt',
//         body: `Sie wurden eingeladen, ${
//           businessName || 'unserem Team'
//         } beizutreten. Akzeptieren Sie die Einladung, um zu beginnen.`,
//       },
//       tr: {
//         title: 'Katılma Daveti',
//         body: `Siz ${
//           businessName || 'ekibimize'
//         } katılmaya davet edildiniz. Başlamak için daveti kabul edin.`,
//       },
//       es: {
//         title: 'Invitación para unirse',
//         body: `Has sido invitado(a) a unirte a ${
//           businessName || 'nuestro equipo'
//         }. Acepta la invitación para comenzar.`,
//       },
//     };

//     return messages[locale] || messages.en;
//   }
// }

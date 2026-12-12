// import {
//   MessageGenerator,
//   NotificationMetadata,
// } from '../../components/notifications/getProcessor/notification-processor.service';
// import { Locale } from '../../components/notifications/getProcessor/shift-attendance.generator';

// export class EmployeeJoinedMessageGenerator implements MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string } {
//     const { employeeName, businessName } = metadata;

//     const messages: Record<Locale, { title: string; body: string }> = {
//       en: {
//         title: 'New Team Member Joined',
//         body: `${employeeName} has joined ${
//           businessName || 'your team'
//         }. Welcome them to the organization!`,
//       },
//       ar: {
//         title: 'انضم عضو جديد للفريق',
//         body: `${employeeName} انضم إلى ${
//           businessName || 'فريقك'
//         }. مرحبًا به في المنظمة!`,
//       },
//       fr: {
//         title: "Nouveau Membre dans l'Équipe",
//         body: `${employeeName} a rejoint ${
//           businessName || 'votre équipe'
//         }. Souhaitez-lui la bienvenue dans l'organisation !`,
//       },
//       de: {
//         title: 'Neues Teammitglied Beigetreten',
//         body: `${employeeName} ist ${
//           businessName || 'Ihrem Team'
//         } beigetreten. Heißen Sie sie in der Organisation willkommen!`,
//       },
//       tr: {
//         title: 'Yeni Takım Üyesi Katıldı',
//         body: `${employeeName}, ${
//           businessName || 'ekibinize'
//         } katıldı. Organizasyona hoş geldiniz!`,
//       },
//       es: {
//         title: 'Nuevo Miembro del Equipo Se Unió',
//         body: `${employeeName} se ha unido a ${
//           businessName || 'su equipo'
//         }. ¡Dale la bienvenida a la organización!`,
//       },
//     };

//     return messages[locale] || messages.en;
//   }
// }

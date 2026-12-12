// // services/email/email-templates.service.ts

// import { Locale } from "../../../branch/Manager/payScheduleLocalization";
// import {  EmailTemplate, ShiftUpdateEmailData } from "../types/email.types";

// const currentYear = new Date().getFullYear();

// const emailTemplates: Record<Locale, EmailTemplate> = {
//   en: {
//     subject: 'Shift Schedule Updated - Action Required',
//     preheader: 'Your shift schedule has been updated. Please review the changes.',
//     title: 'Shift Schedule Updated',
//     greeting: 'Hello,',
//     message: 'Your shift schedule has been updated. Please review the changes below:',
//     shiftDetailsTitle: 'Shift Details',
//     changesNotice: 'Please review your updated schedule and plan accordingly.',
//     actionRequired: 'Action Required',
//     viewShiftButton: 'View My Schedule',
//     supportText: 'Contact Support',
//     regards: 'Best regards,<br />The YouClockIn Team',
//     footer: `© ${currentYear} YouClockIn. All rights reserved.`,
//   },
//   fr: {
//     subject: 'Horaire de travail mis à jour - Action requise',
//     preheader: 'Votre horaire de travail a été mis à jour. Veuillez vérifier les changements.',
//     title: 'Horaire de travail mis à jour',
//     greeting: 'Bonjour,',
//     message: 'Votre horaire de travail a été mis à jour. Veuillez vérifier les changements ci-dessous:',
//     shiftDetailsTitle: 'Détails de l\'horaire',
//     changesNotice: 'Veuillez consulter votre horaire mis à jour et planifier en conséquence.',
//     actionRequired: 'Action requise',
//     viewShiftButton: 'Voir mon horaire',
//     supportText: 'Contacter le support',
//     regards: 'Cordialement,<br />L\'équipe YouClockIn',
//     footer: `© ${currentYear} YouClockIn. Tous droits réservés.`,
//   },
//   ar: {
//     subject: 'تم تحديث جدول المناوبة - إجراء مطلوب',
//     preheader: 'تم تحديث جدول المناوبة الخاص بك. يرجى مراجعة التغييرات.',
//     title: 'تم تحديث جدول المناوبة',
//     greeting: 'مرحباً،',
//     message: 'تم تحديث جدول المناوبة الخاص بك. يرجى مراجعة التغييرات أدناه:',
//     shiftDetailsTitle: 'تفاصيل المناوبة',
//     changesNotice: 'يرجى مراجعة جدولك المحدث والتخطيط وفقاً لذلك.',
//     actionRequired: 'إجراء مطلوب',
//     viewShiftButton: 'عرض جدولي',
//     supportText: 'اتصل بالدعم',
//     regards: 'أطيب التحيات،<br />فريق YouClockIn',
//     footer: `© ${currentYear} YouClockIn. جميع الحقوق محفوظة.`,
//   },
//   tr: {
//     subject: 'Vardiya Programı Güncellendi - İşlem Gerekli',
//     preheader: 'Vardiya programınız güncellendi. Lütfen değişiklikleri inceleyin.',
//     title: 'Vardiya Programı Güncellendi',
//     greeting: 'Merhaba,',
//     message: 'Vardiya programınız güncellendi. Lütfen aşağıdaki değişiklikleri inceleyin:',
//     shiftDetailsTitle: 'Vardiya Detayları',
//     changesNotice: 'Lütfen güncellenen programınızı inceleyin ve buna göre planlama yapın.',
//     actionRequired: 'İşlem Gerekli',
//     viewShiftButton: 'Programımı Görüntüle',
//     supportText: 'Destek ile İletişime Geç',
//     regards: 'Saygılarımızla,<br />YouClockIn Ekibi',
//     footer: `© ${currentYear} YouClockIn. Tüm hakları saklıdır.`,
//   },
//   es: {
//     subject: 'Horario de turno actualizado - Acción requerida',
//     preheader: 'Su horario de turno ha sido actualizado. Por favor revise los cambios.',
//     title: 'Horario de turno actualizado',
//     greeting: 'Hola,',
//     message: 'Su horario de turno ha sido actualizado. Por favor revise los cambios a continuación:',
//     shiftDetailsTitle: 'Detalles del turno',
//     changesNotice: 'Por favor revise su horario actualizado y planifique en consecuencia.',
//     actionRequired: 'Acción requerida',
//     viewShiftButton: 'Ver mi horario',
//     supportText: 'Contactar soporte',
//     regards: 'Atentamente,<br />El equipo de YouClockIn',
//     footer: `© ${currentYear} YouClockIn. Todos los derechos reservados.`,
//   },
//   de: {
//     subject: 'Schichtplan aktualisiert - Handlung erforderlich',
//     preheader: 'Ihr Schichtplan wurde aktualisiert. Bitte überprüfen Sie die Änderungen.',
//     title: 'Schichtplan aktualisiert',
//     greeting: 'Hallo,',
//     message: 'Ihr Schichtplan wurde aktualisiert. Bitte überprüfen Sie die folgenden Änderungen:',
//     shiftDetailsTitle: 'Schichtdetails',
//     changesNotice: 'Bitte überprüfen Sie Ihren aktualisierten Zeitplan und planen Sie entsprechend.',
//     actionRequired: 'Handlung erforderlich',
//     viewShiftButton: 'Meinen Zeitplan anzeigen',
//     supportText: 'Support kontaktieren',
//     regards: 'Mit freundlichen Grüßen,<br />Das YouClockIn Team',
//     footer: `© ${currentYear} YouClockIn. Alle Rechte vorbehalten.`,
//   },
// };

// function getTemplate(locale: Locale): EmailTemplate {
//   return emailTemplates[locale] ?? emailTemplates['en'];
// }

// function buildShiftUpdateHtml(
//   locale: Locale,
//   data: ShiftUpdateEmailData
// ): string {
//   const template = getTemplate(locale);
//   const isRTL = locale === 'ar';
//   const direction = isRTL ? 'rtl' : 'ltr';
//   const textAlign = isRTL ? 'right' : 'left';
//   const frontendUrl = 'https://youclockin.com/a';

//   return `
//   <!doctype html>
//   <html lang="${locale}" dir="${direction}">
//     <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,'Segoe UI',sans-serif;color:#181c23;">
//       <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
//         ${template.preheader}
//       </div>

//       <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fb;padding:24px 12px;">
//         <tr>
//           <td align="center">
//             <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #dde2f4;">
              
//               <!-- Header -->
//               <tr>
//                 <td style="background:#005bc0;padding:28px 24px;text-align:center;color:#ffffff;">
//                   <div style="font-size:14px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
//                     YouClockIn
//                   </div>
//                   <h1 style="margin:10px 0 0;font-size:28px;line-height:1.15;font-weight:900;">
//                     ${template.title}
//                   </h1>
//                  </td>
//               </tr>

//               <!-- Content -->
//               <tr>
//                 <td style="padding:28px 24px;text-align:${textAlign};">
//                   ${data.employeeName ? `<p style="margin:0 0 16px;font-size:16px;line-height:1.7;">${template.greeting} ${data.employeeName},</p>` : `<p style="margin:0 0 16px;font-size:16px;line-height:1.7;">${template.greeting}</p>`}

//                   <p style="margin:0 0 16px;font-size:16px;line-height:1.7;">
//                     ${template.message}
//                   </p>

//                   <!-- Shift Details Box -->
//                   <div style="margin:0 0 22px;padding:18px;border-radius:16px;background:#eef6ff;border:1px solid #d8e2ff;">
//                     <p style="margin:0 0 10px;font-size:16px;line-height:1.7;color:#181c23;font-weight:700;">
//                       ${template.shiftDetailsTitle}
//                     </p>
//                     <p style="margin:0;font-size:14px;line-height:1.6;color:#414754;">
//                       <strong>Shift:</strong> ${data.shiftName}<br/>
//                       <strong>Branch:</strong> ${data.branchName}
//                     </p>
//                   </div>

//                   <!-- Changes Notice -->
//                   <div style="margin:20px 0;padding:16px;border-radius:14px;background:#fff7e8;border:1px solid #ffd89b;">
//                     <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#5b3a00;font-weight:900;">
//                       ${template.actionRequired}
//                     </p>
//                     <p style="margin:0;font-size:14px;line-height:1.7;color:#5b3a00;">
//                       ${template.changesNotice}
//                     </p>
//                   </div>

//                   <!-- View Schedule Button -->
//                   <div style="margin:24px 0;text-align:center;">
//                     <a href="${frontendUrl}" 
//                        style="display:inline-block;background:#005bc0;color:#ffffff;padding:12px 28px;border-radius:8px;font-size:15px;font-weight:800;text-decoration:none;margin:8px 0;">
//                       ${template.viewShiftButton}
//                     </a>
//                   </div>

//                   <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#414754;">
//                     <a href="mailto:support@youclockin.com" style="color:#005bc0;font-weight:800;text-decoration:none;">
//                       ${template.supportText}
//                     </a>
//                   </p>

//                   <p style="margin:0;font-size:15px;line-height:1.7;color:#181c23;">
//                     ${template.regards}
//                   </p>
//                  </td>
//               </tr>

//               <!-- Footer -->
//               <tr>
//                 <td style="background:#f1f3fe;padding:16px 24px;text-align:center;border-top:1px solid #dde2f4;">
//                   <p style="margin:0;font-size:12px;line-height:1.6;color:#717786;">
//                     ${template.footer}
//                   </p>
//                  </td>
//               </tr>

//              </table>
//            </td>
//          </tr>
//        </table>
//     </body>
//   </html>
//   `;
// }

// export const getEmailTemplate = (locale: Locale, data: ShiftUpdateEmailData): { subject: string; html: string } => {
//   const template = getTemplate(locale);
//   return {
//     subject: template.subject,
//     html: buildShiftUpdateHtml(locale, data),
//   };
// };
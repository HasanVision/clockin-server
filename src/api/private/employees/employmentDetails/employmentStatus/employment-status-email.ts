// import { getResend } from '../../../../mail/email.service';

// interface EmploymentStatusEmailParams {
//   to: string;
//   recipientName: string;
//   oldStatus: string;
//   newStatus: string;
//   reason: string | null;
//   updatedBy: string;
//   branchName: string;
//   date: Date;
//   locale: 'en' | 'ar' | 'fr' | 'tr' | 'es' | 'de';
// }

// export const sendEmploymentStatusUpdateEmail = async (
//   params: EmploymentStatusEmailParams,
// ): Promise<void> => {
//   const resend = getResend();
//   if (!resend) {
//     console.log('Email not sent - RESEND_API_KEY not configured');
//     return;
//   }
//   const domain = process.env['DOMAIN'];

//   // Determine if this is a termination/firing (status that ends employment)
//   const isTermination = [
//     'Terminated',
//     'Resigned',
//     'Retired',
//     'Laid Off',
//     'Expired',
//     'Abandoned',
//   ].includes(params.newStatus);
//   const isSuspension = ['Suspended', 'On Leave', 'Furloughed'].includes(params.newStatus);

//   // Choose colors based on status type
//   let headerColor = '#667eea'; // default purple
//   let borderColor = '#e5e7eb';
//   let badgeColor = '#f59e0b'; // warning orange
//   let badgeBgColor = '#fef3c7';

//   if (isTermination) {
//     headerColor = '#dc2626'; // Red - urgent/termination
//     borderColor = '#fecaca';
//     badgeColor = '#dc2626';
//     badgeBgColor = '#fee2e2';
//   } else if (isSuspension) {
//     headerColor = '#f59e0b'; // Orange - warning
//     borderColor = '#fed7aa';
//     badgeColor = '#f59e0b';
//     badgeBgColor = '#fffbeb';
//   }

//   const emailTemplates = {
//     en: {
//       subject: isTermination
//         ? `⚠️ Important: Your employment has been ${params.newStatus.toLowerCase()}`
//         : `Your employment status has been updated to ${params.newStatus}`,
//       greeting: 'Dear',
//       headerTitle: isTermination ? 'Employment Status Update' : 'Employment Status Updated',
//       message: isTermination
//         ? `We regret to inform you that your employment status has been changed from "${params.oldStatus}" to "${params.newStatus}".`
//         : `Your employment status has been updated from "${params.oldStatus}" to "${params.newStatus}".`,
//       reason: 'Reason for change',
//       updatedBy: 'Updated by',
//       branch: 'Branch',
//       date: 'Date',
//       support: isTermination
//         ? 'Please contact HR if you have any questions about this decision.'
//         : 'If you have any questions, please contact your manager or HR department.',
//       footer: 'This is an automated message from YouClockIn.',

//       note: isTermination
//         ? 'This change affects your access to the system and future payroll.'
//         : null,
//     },
//     ar: {
//       subject: isTermination
//         ? `⚠️ مهم: تم ${params.newStatus === 'Terminated' ? 'إنهاء' : 'تغيير'} خدمتك`
//         : `تم تحديث حالة وظيفتك إلى ${params.newStatus}`,
//       greeting: 'عزيزي',
//       headerTitle: isTermination ? 'تحديث حالة التوظيف' : 'تم تحديث حالة التوظيف',
//       message: isTermination
//         ? `نأسف لإبلاغك أنه تم تغيير حالتك الوظيفية من "${params.oldStatus}" إلى "${params.newStatus}".`
//         : `تم تحديث حالتك الوظيفية من "${params.oldStatus}" إلى "${params.newStatus}".`,
//       reason: 'سبب التغيير',
//       updatedBy: 'تم التحديث بواسطة',
//       branch: 'الفرع',
//       date: 'التاريخ',
//       support: isTermination
//         ? 'يرجى الاتصال بقسم الموارد البشرية إذا كان لديك أي أسئلة بخصوص هذا القرار.'
//         : 'إذا كان لديك أي أسئلة، يرجى الاتصال بمديرك أو قسم الموارد البشرية.',
//       footer: 'هذه رسالة آلية من YouClockIn.',

//       note: isTermination ? 'يؤثر هذا التغيير على وصولك إلى النظام والرواتب المستقبلية.' : null,
//     },
//     fr: {
//       subject: isTermination
//         ? `⚠️ Important : Votre emploi a été ${
//             params.newStatus === 'Terminated' ? 'terminé' : 'modifié'
//           }`
//         : `Votre statut d'emploi a été mis à jour vers ${params.newStatus}`,
//       greeting: 'Cher',
//       headerTitle: isTermination ? "Mise à jour du statut d'emploi" : "Statut d'emploi mis à jour",
//       message: isTermination
//         ? `Nous regrettons de vous informer que votre statut d'emploi a été changé de "${params.oldStatus}" à "${params.newStatus}".`
//         : `Votre statut d'emploi a été mis à jour de "${params.oldStatus}" à "${params.newStatus}".`,
//       reason: 'Raison du changement',
//       updatedBy: 'Mis à jour par',
//       branch: 'Succursale',
//       date: 'Date',
//       support: isTermination
//         ? 'Veuillez contacter les RH si vous avez des questions concernant cette décision.'
//         : 'Si vous avez des questions, veuillez contacter votre gestionnaire ou les RH.',
//       footer: 'Ceci est un message automatique de YouClockIn.',

//       note: isTermination
//         ? 'Ce changement affecte votre accès au système et vos futures paies.'
//         : null,
//     },
//     tr: {
//       subject: isTermination
//         ? `⚠️ Önemli: İş durumunuz ${
//             params.newStatus === 'Terminated' ? 'sonlandırıldı' : 'değiştirildi'
//           }`
//         : `İş durumunuz ${params.newStatus} olarak güncellendi`,
//       greeting: 'Sayın',
//       headerTitle: isTermination ? 'İş Durumu Güncellemesi' : 'İş Durumu Güncellendi',
//       message: isTermination
//         ? `İş durumunuzun "${params.oldStatus}" durumundan "${params.newStatus}" durumuna değiştirildiğini üzülerek bildiririz.`
//         : `İş durumunuz "${params.oldStatus}" durumundan "${params.newStatus}" durumuna güncellendi.`,
//       reason: 'Değişiklik nedeni',
//       updatedBy: 'Güncelleyen',
//       branch: 'Şube',
//       date: 'Tarih',
//       support: isTermination
//         ? 'Bu kararla ilgili sorularınız varsa lütfen İK ile iletişime geçin.'
//         : 'Sorularınız varsa, lütfen yöneticiniz veya İK departmanı ile iletişime geçin.',
//       footer: "Bu, YouClockIn'dan otomatik bir mesajdır.",

//       note: isTermination
//         ? 'Bu değişiklik sisteme erişiminizi ve gelecekteki maaş ödemelerinizi etkiler.'
//         : null,
//     },
//     es: {
//       subject: isTermination
//         ? `⚠️ Importante: Su empleo ha sido ${
//             params.newStatus === 'Terminated' ? 'terminado' : 'cambiado'
//           }`
//         : `Su estado laboral ha sido actualizado a ${params.newStatus}`,
//       greeting: 'Estimado',
//       headerTitle: isTermination ? 'Actualización de Estado Laboral' : 'Estado Laboral Actualizado',
//       message: isTermination
//         ? `Lamentamos informarle que su estado laboral ha cambiado de "${params.oldStatus}" a "${params.newStatus}".`
//         : `Su estado laboral ha sido actualizado de "${params.oldStatus}" a "${params.newStatus}".`,
//       reason: 'Razón del cambio',
//       updatedBy: 'Actualizado por',
//       branch: 'Sucursal',
//       date: 'Fecha',
//       support: isTermination
//         ? 'Por favor, comuníquese con Recursos Humanos si tiene alguna pregunta sobre esta decisión.'
//         : 'Si tiene alguna pregunta, comuníquese con su gerente o el departamento de RRHH.',
//       footer: 'Este es un mensaje automático de YouClockIn.',

//       note: isTermination
//         ? 'Este cambio afecta su acceso al sistema y sus futuros pagos de nómina.'
//         : null,
//     },
//     de: {
//       subject: isTermination
//         ? `⚠️ Wichtig: Ihr Arbeitsverhältnis wurde ${
//             params.newStatus === 'Terminated' ? 'beendet' : 'geändert'
//           }`
//         : `Ihr Beschäftigungsstatus wurde auf ${params.newStatus} aktualisiert`,
//       greeting: 'Sehr geehrte/r',
//       headerTitle: isTermination
//         ? 'Aktualisierung des Beschäftigungsstatus'
//         : 'Beschäftigungsstatus Aktualisiert',
//       message: isTermination
//         ? `Wir bedauern, Ihnen mitteilen zu müssen, dass Ihr Beschäftigungsstatus von "${params.oldStatus}" auf "${params.newStatus}" geändert wurde.`
//         : `Ihr Beschäftigungsstatus wurde von "${params.oldStatus}" auf "${params.newStatus}" aktualisiert.`,
//       reason: 'Grund für die Änderung',
//       updatedBy: 'Aktualisiert von',
//       branch: 'Filiale',
//       date: 'Datum',
//       support: isTermination
//         ? 'Bitte wenden Sie sich an die Personalabteilung, wenn Sie Fragen zu dieser Entscheidung haben.'
//         : 'Wenn Sie Fragen haben, wenden Sie sich bitte an Ihren Vorgesetzten oder die Personalabteilung.',
//       footer: 'Dies ist eine automatische Nachricht von YouClockIn.',

//       note: isTermination
//         ? 'Diese Änderung beeinflusst Ihren Systemzugriff und zukünftige Gehaltszahlungen.'
//         : null,
//     },
//   };
//   const template = emailTemplates[params.locale] || emailTemplates.en;
//   const isRTL = params.locale === 'ar';
//   const direction = isRTL ? 'rtl' : 'ltr';

//   await resend.emails.send({
//     from: 'YouClockIn <noreply@youclockin.com>',
//     to: params.to,
//     subject: template.subject,
//     html: `
// <!DOCTYPE html>
// <html lang="${params.locale}" dir="${direction}">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${template.subject}</title>
//     <style>
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body { font-family: 'Inter', sans-serif; line-height: 1.6; background: #f8fafc; direction: ${direction}; }
//         .container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
//         .header { background: linear-gradient(135deg, ${headerColor} 0%, ${
//           isTermination ? '#991b1b' : '#764ba2'
//         } 100%); padding: 30px; text-align: center; color: #fff; }
//         .warning-badge { display: inline-block; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; background: ${badgeBgColor}; color: ${badgeColor}; margin-bottom: 15px; }
//         .status-badge { display: inline-block; padding: 8px 16px; border-radius: 24px; font-size: 16px; font-weight: 700; background: ${badgeBgColor}; color: ${badgeColor}; border: 2px solid ${badgeColor}; }
//         .content { padding: 30px; }
//         .warning-box { background: ${badgeBgColor}; border-left: 4px solid ${badgeColor}; padding: 15px; margin: 20px 0; border-radius: 8px; }
//         .details { background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0; }
//         .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 12px; }
//         .btn { display: inline-block; padding: 12px 24px; background: ${headerColor}; color: #fff; text-decoration: none; border-radius: 8px; margin-top: 20px; font-weight: 600; }
//         .note { font-size: 12px; color: ${badgeColor}; margin-top: 15px; padding: 10px; background: ${badgeBgColor}; border-radius: 6px; text-align: center; }
//         hr { margin: 20px 0; border: none; border-top: 1px solid #e5e7eb; }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             ${isTermination ? '<div class="warning-badge">⚠️ IMPORTANT NOTICE</div>' : ''}
//             <h1>${template.headerTitle}</h1>
//         </div>
//         <div class="content">
//             <p>${template.greeting} ${params.recipientName},</p>
            
//             ${
//               isTermination
//                 ? `
//             <div class="warning-box">
//                 <strong>⚠️ ${template.message}</strong>
//             </div>
//             `
//                 : `
//             <p>${template.message}</p>
//             `
//             }
            
//             <div class="details">
//                 <strong>${template.reason}:</strong> ${params.reason || 'Not specified'}<br>
//                 <strong>${template.updatedBy}:</strong> ${params.updatedBy}<br>
//                 <strong>${template.branch}:</strong> ${params.branchName}<br>
//                 <strong>${template.date}:</strong> ${params.date.toLocaleDateString()}
//             </div>
            
//             ${template.note ? `<div class="note">📌 ${template.note}</div>` : ''}
            
//             <p>${template.support}</p>
            
     
//         </div>
//         <div class="footer">
//             <p>${template.footer}</p>
//             <hr>
//             <p style="font-size: 11px;">&copy; ${new Date().getFullYear()} YouClockIn, Inc. All rights reserved.</p>
//         </div>
//     </div>
// </body>
// </html>
//     `,
//   });
// };

// import { UserInquiryType } from "@prisma/client";

// import { Locale } from "../../../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "../../email.service";

// export const sendUserContactNotification = async (
//   contactData: {
//     id: string;
//     profileId: string;
//     profileName: string;
//     userEmail: string;
//     userName: string;
//     inquiryType: UserInquiryType;
//     subject: string;
//     message: string;
//     contactPreference: string;
//     urgency: string;
//     createdAt: Date;
//   },
//   locale: Locale,
// ): Promise<void> => {
//   try {
//     // Define email templates for dif// erent locales
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }
//     const supportEmail =
//       process.env["SUPPORT_EMAIL"] || "support@youclockin.com";
//     const adminEmail = process.env["ADMIN_EMAIL"] || "admin@youclockin.com";
//     const domain = process.env["DOMAIN"] || "https://youclockin.com";

//     const emailTemplates = {
//       en: {
//         adminSubject: `🎫 New Support Ticket [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `Support Ticket Received [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 New Support Ticket",
//         userGreeting: "User:",
//         priority: "PRIORITY",
//         userInformation: "User Information",
//         nameLabel: "Name:",
//         profileLabel: "Profile:",
//         emailLabel: "Email:",
//         contactPreferenceLabel: "Contact Preference:",
//         ticketDetails: "Ticket Details",
//         inquiryTypeLabel: "Inquiry Type:",
//         subjectLabel: "Subject:",
//         submittedLabel: "Submitted:",
//         messageLabel: "Message:",
//         viewTicket: "View Ticket",
//         replyToUser: "Reply to User",
//         ticketId: "Ticket ID:",
//         profileId: "Profile ID:",
//         attentionRequired: "This ticket requires attention within",
//         urgentResponse: "1 hour",
//         highResponse: "4 hours",
//         normalResponse: "24 hours",
//         lowResponse: "48 hours",
//         // User auto-reply translations
//         supportTicketReceived: "Support Ticket Received",
//         wereOnIt: "We're on it,",
//         thankYouMessage: `Thank you for contacting YouClockIn Support. We've received your ${contactData.inquiryType.toLowerCase()} ticket and our team is already looking into it.`,
//         ticketDetailsLabel: "Ticket Details:",
//         priorityLabel: "Priority:",
//         contactMethodLabel: "Contact Method:",
//         expectedResponseTime: "Expected Response Time",
//         willContactYou: "We'll contact you via",
//         withUpdates: "with updates and solutions.",
//         viewTicketStatus:
//           "You can view your ticket status and add additional information by visiting",
//         yourSupportDashboard: "your support dashboard",
//         bestRegards: "Best regards,",
//         supportTeam: "The YouClockIn Support Team",
//         automatedMessage: "This is an automated message.",
//         urgent: "URGENT",
//         high: "HIGH",
//         normal: "NORMAL",
//         low: "LOW",
//       },
//       ar: {
//         adminSubject: `🎫 تذكرة دعم جديدة [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `تم استلام تذكرة الدعم [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 تذكرة دعم جديدة",
//         userGreeting: "المستخدم:",
//         priority: "الأولوية",
//         userInformation: "معلومات المستخدم",
//         nameLabel: "الاسم:",
//         profileLabel: "الملف الشخصي:",
//         emailLabel: "البريد الإلكتروني:",
//         contactPreferenceLabel: "طريقة الاتصال المفضلة:",
//         ticketDetails: "تفاصيل التذكرة",
//         inquiryTypeLabel: "نوع الاستفسار:",
//         subjectLabel: "الموضوع:",
//         submittedLabel: "تم الإرسال:",
//         messageLabel: "الرسالة:",
//         viewTicket: "عرض التذكرة",
//         replyToUser: "الرد على المستخدم",
//         ticketId: "رقم التذكرة:",
//         profileId: "رقم الملف الشخصي:",
//         attentionRequired: "هذه التذكرة تتطلب الاهتمام خلال",
//         urgentResponse: "ساعة واحدة",
//         highResponse: "4 ساعات",
//         normalResponse: "24 ساعة",
//         lowResponse: "48 ساعة",
//         // User auto-reply translations
//         supportTicketReceived: "تم استلام تذكرة الدعم",
//         wereOnIt: "نحن نعمل عليها،",
//         thankYouMessage: `شكراً لتواصلك مع دعم YouClockIn. لقد استلمنا تذكرتك من نوع ${contactData.inquiryType.toLowerCase()} وفريقنا يبحث فيها بالفعل.`,
//         ticketDetailsLabel: "تفاصيل التذكرة:",
//         priorityLabel: "الأولوية:",
//         contactMethodLabel: "طريقة الاتصال:",
//         expectedResponseTime: "وقت الاستجابة المتوقع",
//         willContactYou: "سنتواصل معك عبر",
//         withUpdates: "بالتحديثات والحلول.",
//         viewTicketStatus:
//           "يمكنك عرض حالة تذكرتك وإضافة معلومات إضافية عن طريق زيارة",
//         yourSupportDashboard: "لوحة تحكم الدعم الخاصة بك",
//         bestRegards: "أطيب التحيات،",
//         supportTeam: "فريق دعم YouClockIn",
//         automatedMessage: "هذه رسالة آلية.",
//         urgent: "عاجل",
//         high: "مرتفع",
//         normal: "عادي",
//         low: "منخفض",
//       },
//       fr: {
//         adminSubject: `🎫 Nouveau Ticket de Support [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `Ticket de Support Reçu [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 Nouveau Ticket de Support",
//         userGreeting: "Utilisateur:",
//         priority: "PRIORITÉ",
//         userInformation: "Informations Utilisateur",
//         nameLabel: "Nom:",
//         profileLabel: "Profil:",
//         emailLabel: "E-mail:",
//         contactPreferenceLabel: "Préférence de Contact:",
//         ticketDetails: "Détails du Ticket",
//         inquiryTypeLabel: "Type de Demande:",
//         subjectLabel: "Sujet:",
//         submittedLabel: "Soumis le:",
//         messageLabel: "Message:",
//         viewTicket: "Voir le Ticket",
//         replyToUser: "Répondre à l'Utilisateur",
//         ticketId: "ID du Ticket:",
//         profileId: "ID du Profil:",
//         attentionRequired: "Ce ticket nécessite une attention dans",
//         urgentResponse: "1 heure",
//         highResponse: "4 heures",
//         normalResponse: "24 heures",
//         lowResponse: "48 heures",
//         // User auto-reply translations
//         supportTicketReceived: "Ticket de Support Reçu",
//         wereOnIt: "Nous nous en occupons,",
//         thankYouMessage: `Merci d'avoir contacté le Support YouClockIn. Nous avons reçu votre ticket de ${contactData.inquiryType.toLowerCase()} et notre équipe l'examine déjà.`,
//         ticketDetailsLabel: "Détails du Ticket:",
//         priorityLabel: "Priorité:",
//         contactMethodLabel: "Méthode de Contact:",
//         expectedResponseTime: "Temps de Réponse Estimé",
//         willContactYou: "Nous vous contacterons via",
//         withUpdates: "avec des mises à jour et des solutions.",
//         viewTicketStatus:
//           "Vous pouvez consulter le statut de votre ticket et ajouter des informations supplémentaires en visitant",
//         yourSupportDashboard: "votre tableau de bord de support",
//         bestRegards: "Cordialement,",
//         supportTeam: "L'équipe de Support YouClockIn",
//         automatedMessage: "Ceci est un message automatique.",
//         urgent: "URGENT",
//         high: "ÉLEVÉE",
//         normal: "NORMALE",
//         low: "FAIBLE",
//       },
//       tr: {
//         adminSubject: `🎫 Yeni Destek Talebi [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `Destek Talebi Alındı [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 Yeni Destek Talebi",
//         userGreeting: "Kullanıcı:",
//         priority: "ÖNCELİK",
//         userInformation: "Kullanıcı Bilgileri",
//         nameLabel: "Ad:",
//         profileLabel: "Profil:",
//         emailLabel: "E-posta:",
//         contactPreferenceLabel: "İletişim Tercihi:",
//         ticketDetails: "Talep Detayları",
//         inquiryTypeLabel: "Sorgu Türü:",
//         subjectLabel: "Konu:",
//         submittedLabel: "Gönderildi:",
//         messageLabel: "Mesaj:",
//         viewTicket: "Talebi Görüntüle",
//         replyToUser: "Kullanıcıya Yanıtla",
//         ticketId: "Talep ID:",
//         profileId: "Profil ID:",
//         attentionRequired: "Bu talep şu süre içinde dikkat gerektirir:",
//         urgentResponse: "1 saat",
//         highResponse: "4 saat",
//         normalResponse: "24 saat",
//         lowResponse: "48 saat",
//         // User auto-reply translations
//         supportTicketReceived: "Destek Talebi Alındı",
//         wereOnIt: "Üzerinde çalışıyoruz,",
//         thankYouMessage: `YouClockIn Destek'e ulaştığınız için teşekkür ederiz. ${contactData.inquiryType.toLowerCase()} talebinizi aldık ve ekibimiz şimdiden incelemeye başladı.`,
//         ticketDetailsLabel: "Talep Detayları:",
//         priorityLabel: "Öncelik:",
//         contactMethodLabel: "İletişim Yöntemi:",
//         expectedResponseTime: "Beklenen Yanıt Süresi",
//         willContactYou: "Sizinle iletişime geçeceğiz",
//         withUpdates: "güncellemeler ve çözümlerle.",
//         viewTicketStatus:
//           "Talep durumunuzu görüntüleyebilir ve ek bilgi ekleyebilirsiniz:",
//         yourSupportDashboard: "destek paneliniz",
//         bestRegards: "Saygılarımızla,",
//         supportTeam: "YouClockIn Destek Ekibi",
//         automatedMessage: "Bu otomatik bir mesajdır.",
//         urgent: "ACİL",
//         high: "YÜKSEK",
//         normal: "NORMAL",
//         low: "DÜŞÜK",
//       },
//       es: {
//         adminSubject: `🎫 Nuevo Ticket de Soporte [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `Ticket de Soporte Recibido [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 Nuevo Ticket de Soporte",
//         userGreeting: "Usuario:",
//         priority: "PRIORIDAD",
//         userInformation: "Información del Usuario",
//         nameLabel: "Nombre:",
//         profileLabel: "Perfil:",
//         emailLabel: "Correo Electrónico:",
//         contactPreferenceLabel: "Preferencia de Contacto:",
//         ticketDetails: "Detalles del Ticket",
//         inquiryTypeLabel: "Tipo de Consulta:",
//         subjectLabel: "Asunto:",
//         submittedLabel: "Enviado:",
//         messageLabel: "Mensaje:",
//         viewTicket: "Ver Ticket",
//         replyToUser: "Responder al Usuario",
//         ticketId: "ID del Ticket:",
//         profileId: "ID del Perfil:",
//         attentionRequired: "Este ticket requiere atención dentro de",
//         urgentResponse: "1 hora",
//         highResponse: "4 horas",
//         normalResponse: "24 horas",
//         lowResponse: "48 horas",
//         // User auto-reply translations
//         supportTicketReceived: "Ticket de Soporte Recibido",
//         wereOnIt: "¡Estamos en ello,",
//         thankYouMessage: `Gracias por contactar al Soporte de YouClockIn. Hemos recibido su ticket de ${contactData.inquiryType.toLowerCase()} y nuestro equipo ya lo está revisando.`,
//         ticketDetailsLabel: "Detalles del Ticket:",
//         priorityLabel: "Prioridad:",
//         contactMethodLabel: "Método de Contacto:",
//         expectedResponseTime: "Tiempo de Respuesta Esperado",
//         willContactYou: "Nos contactaremos con usted a través de",
//         withUpdates: "con actualizaciones y soluciones.",
//         viewTicketStatus:
//           "Puede ver el estado de su ticket y agregar información adicional visitando",
//         yourSupportDashboard: "su panel de soporte",
//         bestRegards: "Atentamente,",
//         supportTeam: "El equipo de Soporte de YouClockIn",
//         automatedMessage: "Este es un mensaje automático.",
//         urgent: "URGENTE",
//         high: "ALTA",
//         normal: "NORMAL",
//         low: "BAJA",
//       },
//       de: {
//         adminSubject: `🎫 Neues Support-Ticket [${contactData.urgency}]: ${contactData.subject}`,
//         userSubject: `Support-Ticket Empfangen [${contactData.id}] - ${contactData.subject}`,
//         newSupportTicket: "🎫 Neues Support-Ticket",
//         userGreeting: "Benutzer:",
//         priority: "PRIORITÄT",
//         userInformation: "Benutzerinformationen",
//         nameLabel: "Name:",
//         profileLabel: "Profil:",
//         emailLabel: "E-Mail:",
//         contactPreferenceLabel: "Kontaktpräferenz:",
//         ticketDetails: "Ticket-Details",
//         inquiryTypeLabel: "Anfragetyp:",
//         subjectLabel: "Betreff:",
//         submittedLabel: "Eingereicht:",
//         messageLabel: "Nachricht:",
//         viewTicket: "Ticket Anzeigen",
//         replyToUser: "An Benutzer Antworten",
//         ticketId: "Ticket-ID:",
//         profileId: "Profil-ID:",
//         attentionRequired:
//           "Dieses Ticket erfordert Aufmerksamkeit innerhalb von",
//         urgentResponse: "1 Stunde",
//         highResponse: "4 Stunden",
//         normalResponse: "24 Stunden",
//         lowResponse: "48 Stunden",
//         // User auto-reply translations
//         supportTicketReceived: "Support-Ticket Empfangen",
//         wereOnIt: "Wir kümmern uns darum,",
//         thankYouMessage: `Vielen Dank für die Kontaktaufnahme mit dem YouClockIn-Support. Wir haben Ihr ${contactData.inquiryType.toLowerCase()}-Ticket erhalten und unser Team kümmert sich bereits darum.`,
//         ticketDetailsLabel: "Ticket-Details:",
//         priorityLabel: "Priorität:",
//         contactMethodLabel: "Kontaktmethode:",
//         expectedResponseTime: "Erwartete Antwortzeit",
//         willContactYou: "Wir kontaktieren Sie über",
//         withUpdates: "mit Updates und Lösungen.",
//         viewTicketStatus:
//           "Sie können Ihren Ticket-Status einsehen und zusätzliche Informationen hinzufügen, indem Sie besuchen",
//         yourSupportDashboard: "Ihr Support-Dashboard",
//         bestRegards: "Mit freundlichen Grüßen,",
//         supportTeam: "Das YouClockIn Support-Team",
//         automatedMessage: "Dies ist eine automatische Nachricht.",
//         urgent: "DRINGEND",
//         high: "HOCH",
//         normal: "NORMAL",
//         low: "NIEDRIG",
//       },
//     };

//     const template = emailTemplates[locale] || emailTemplates.en;
//     const isRTL = locale === "ar";
//     const direction = isRTL ? "rtl" : "ltr";
//     const textAlign = isRTL ? "right" : "left";

//     // Helper function to get response time based on urgency
//     const getResponseTime = (urgency: string) => {
//       switch (urgency.toUpperCase()) {
//         case "URGENT":
//           return template.urgentResponse;
//         case "HIGH":
//           return template.highResponse;
//         case "NORMAL":
//           return template.normalResponse;
//         case "LOW":
//           return template.lowResponse;
//         default:
//           return template.normalResponse;
//       }
//     };

//     // Helper function to get localized urgency
//     const getLocalizedUrgency = (urgency: string) => {
//       switch (urgency.toUpperCase()) {
//         case "URGENT":
//           return template.urgent;
//         case "HIGH":
//           return template.high;
//         case "NORMAL":
//           return template.normal;
//         case "LOW":
//           return template.low;
//         default:
//           return template.normal;
//       }
//     };

//     // Email to admin/support team
//     await resend.emails.send({
//       from: "YouClockIn Support <support@youclockin.com>",
//       to: [supportEmail, adminEmail],
//       subject: template.adminSubject,
//       html: `
// <!DOCTYPE html>
// <html lang="${locale}" dir="${direction}">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${template.newSupportTicket}</title>
//     <style>
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; background: #f8fafc; direction: ${direction}; }
//         .container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
//         .header { padding: 30px; text-align: center; color: #fff; }
//         .header-urgent { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); }
//         .header-high { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
//         .header-normal { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
//         .header-low { background: linear-gradient(135deg, #6b7280 0%, #374151 100%); }
//         .content { padding: 30px; }
//         .section { margin-bottom: 25px; padding: 20px; background: #f8fafc; border-radius: 8px; }
//         .urgency-badge { display: inline-block; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; color: #fff; }
//         .urgency-urgent { background: #ef4444; }
//         .urgency-high { background: #f59e0b; }
//         .urgency-normal { background: #10b981; }
//         .urgency-low { background: #6b7280; }
//         .user-info { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
//         .message-box { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px; margin: 15px 0; }
//         .action-buttons { text-align: center; margin: 25px 0; }
//         .btn { display: inline-block; padding: 10px 20px; margin: 0 10px; border-radius: 6px; text-decoration: none; font-weight: 600; transition: all 0.3s ease; }
//         .btn-primary { background: #7c3aed; color: #fff; }
//         .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 12px; }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header header-${contactData.urgency.toLowerCase()}">
//             <h1>${template.newSupportTicket}</h1>
//             <p>${template.userGreeting} ${contactData.userName}</p>
//             <div class="urgency-badge urgency-${contactData.urgency.toLowerCase()}" style="margin-top: 10px;">
//                 ${getLocalizedUrgency(contactData.urgency)} ${template.priority}
//             </div>
//         </div>
        
//         <div class="content">
//             <div class="section">
//                 <h2>${template.userInformation}</h2>
//                 <div class="user-info">
//                     <div>
//                         <strong>${template.nameLabel}</strong><br>
//                         ${contactData.userName}
//                     </div>
//                     <div>
//                         <strong>${template.profileLabel}</strong><br>
//                         ${contactData.profileName}
//                     </div>
//                     <div>
//                         <strong>${template.emailLabel}</strong><br>
//                         ${contactData.userEmail}
//                     </div>
//                     <div>
//                         <strong>${template.contactPreferenceLabel}</strong><br>
//                         ${contactData.contactPreference}
//                     </div>
//                 </div>
//             </div>

//             <div class="section">
//                 <h2>${template.ticketDetails}</h2>
//                 <div style="margin-bottom: 15px;">
//                     <strong>${template.inquiryTypeLabel}</strong> ${
//         contactData.inquiryType
//       }<br>
//                     <strong>${template.subjectLabel}</strong> ${
//         contactData.subject
//       }<br>
//                     <strong>${template.submittedLabel}</strong> ${new Date(
//         contactData.createdAt,
//       ).toLocaleString()}
//                 </div>
//                 <div>
//                     <strong>${template.messageLabel}</strong>
//                     <div class="message-box">${contactData.message}</div>
//                 </div>
//             </div>

//             <div class="action-buttons">
//                 <a href="${domain}/admin/support/${
//         contactData.id
//       }" class="btn btn-primary">${template.viewTicket}</a>
//                 <a href="mailto:${
//                   contactData.userEmail
//                 }" class="btn btn-primary">${template.replyToUser}</a>
//             </div>

//             <div style="text-align: center; color: #6b7280; font-size: 14px; margin-top: 20px;">
//                 ${template.ticketId} ${contactData.id} | ${
//         template.profileId
//       } ${contactData.profileId}
//             </div>
//         </div>
        
//         <div class="footer">
//             <p>${template.attentionRequired} ${getResponseTime(
//         contactData.urgency,
//       )}</p>
//         </div>
//     </div>
// </body>
// </html>
//       `,
//     });

//     // Auto-reply to the user
//     await resend.emails.send({
//       from: "YouClockIn Support <support@youclockin.com>",
//       to: contactData.userEmail,
//       subject: template.userSubject,
//       html: `
// <!DOCTYPE html>
// <html lang="${locale}" dir="${direction}">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${template.supportTicketReceived}</title>
//     <style>
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; background: #f8fafc; direction: ${direction}; }
//         .container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
//         .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center; color: #fff; }
//         .content { padding: 40px 30px; }
//         .ticket-info { background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0; }
//         .eta { background: #f0f9ff; border-radius: 8px; padding: 25px; margin: 25px 0; text-align: center; }
//         .footer { background: #1f2937; color: #9ca3af; padding: 30px; text-align: center; font-size: 14px; }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             <h1>${template.supportTicketReceived}</h1>
//             <p>${template.wereOnIt} ${contactData.userName}!</p>
//         </div>
        
//         <div class="content">
//             <h2 style="color: #1f2937; margin-bottom: 20px;">${
//               template.wereOnIt
//             } ${contactData.userName},</h2>
            
//             <p style="color: #6b7280; margin-bottom: 20px; line-height: 1.7;">
//                 ${template.thankYouMessage}
//             </p>

//             <div class="ticket-info">
//                 <strong>${template.ticketDetailsLabel}</strong><br><br>
//                 • <strong>${template.ticketId}</strong> ${contactData.id}<br>
//                 • <strong>${template.subjectLabel}</strong> ${
//         contactData.subject
//       }<br>
//                 • <strong>${
//                   template.priorityLabel
//                 }</strong> ${getLocalizedUrgency(contactData.urgency)}<br>
//                 • <strong>${template.submittedLabel}</strong> ${new Date(
//         contactData.createdAt,
//       ).toLocaleString()}<br>
//                 • <strong>${template.contactMethodLabel}</strong> ${
//         contactData.contactPreference
//       }
//             </div>

//             <div class="eta">
//                 <h3 style="color: #0369a1; margin-bottom: 15px;">${
//                   template.expectedResponseTime
//                 }</h3>
//                 <p style="font-size: 18px; font-weight: 600; color: #1f2937;">
//                     ${getResponseTime(contactData.urgency)}
//                 </p>
//                 <p style="color: #6b7280; margin-top: 10px;">
//                     ${
//                       template.willContactYou
//                     } ${contactData.contactPreference.toLowerCase()} 
//                     ${template.withUpdates}
//                 </p>
//             </div>

//             <p style="color: #6b7280; margin: 20px 0; line-height: 1.7;">
//                 ${template.viewTicketStatus} 
//                 <a href="${domain}/support/tickets/${
//         contactData.id
//       }" style="color: #7c3aed;">${template.yourSupportDashboard}</a>.
//             </p>

//             <p style="color: #6b7280;">
//                 ${template.bestRegards}<br>
//                 <strong>${template.supportTeam}</strong>
//             </p>
//         </div>
        
//         <div class="footer">
//             <p>&copy; ${new Date().getFullYear()} YouClockIn, Inc. All rights reserved.</p>
//             <p style="margin-top: 10px; font-size: 12px;">
//                 ${template.ticketId} ${contactData.id} | ${
//         template.automatedMessage
//       }
//             </p>
//             <div style="font-family: Arial, sans-serif; font-size: 11px; color: #666666; line-height: 1.4; margin-top: 20px; padding-top: 15px; border-top: 1px solid #e0e0e0;">
//   <p style="margin: 0 0 10px 0;">
//     ${
//       locale === "ar"
//         ? "هذه الرسالة والمرفقات مخصصة فقط للمستلم وقد تحتوي على معلومات سرية أو خاصة تتعلق بحسابك في YouClockIn. إذا لم تكن المستلم المقصود، يرجى حذف هذا البريد الإلكتروني والاتصال بـ"
//         : locale === "fr"
//         ? "Ce message et toutes les pièces jointes sont destinés uniquement au destinataire et peuvent contenir des informations confidentielles ou privilégiées liées à votre compte YouClockIn. Si vous n'êtes pas le destinataire prévu, veuillez supprimer cet e-mail et contacter"
//         : locale === "tr"
//         ? "Bu mesaj ve ekleri yalnızca alıcı içindir ve YouClockIn hesabınızla ilgili gizli veya ayrıcalıklı bilgiler içerebilir. Amaçlanan alıcı değilseniz, lütfen bu e-postayı silin ve iletişime geçin"
//         : locale === "es"
//         ? "Este mensaje y cualquier archivo adjunto están destinados únicamente al destinatario y pueden contener información confidencial o privilegiada relacionada con su cuenta de YouClockIn. Si no es el destinatario previsto, elimine este correo electrónico y contacte a"
//         : locale === "de"
//         ? "Diese Nachricht und alle Anhänge sind nur für den Empfänger bestimmt und können vertrauliche oder privilegierte Informationen in Bezug auf Ihr YouClockIn-Konto enthalten. Wenn Sie nicht der beabsichtigte Empfänger sind, löschen Sie bitte diese E-Mail und kontaktieren Sie"
//         : "This message and any attachments are intended only for the recipient and may contain confidential or privileged information related to your YouClockIn account. If you are not the intended recipient, please delete this email and contact"
//     } 
//     <a href="mailto:support@youclockin.com" style="color: #1976d2;">support@youclockin.com</a>. 
//     ${
//       locale === "ar"
//         ? "الاستخدام أو الإفصاح غير المصرح به محظور."
//         : locale === "fr"
//         ? "Toute utilisation ou divulgation non autorisée est interdite."
//         : locale === "tr"
//         ? "Yetkisiz kullanım veya ifşa yasaktır."
//         : locale === "es"
//         ? "El uso o divulgación no autorizados está prohibido."
//         : locale === "de"
//         ? "Unautorisierte Verwendung oder Offenlegung ist verboten."
//         : "Unauthorized use or disclosure is prohibited."
//     }
//   </p>
//   <p style="margin: 10px 0 0 0; font-weight: bold;">
//     YouClockIn - Workforce Management Solutions<br>
//     <a href="https://youclockin.com" style="color: #1976d2;">https://youclockin.com</a>
//   </p>
// </div>
//         </div>
//     </div>
// </body>
// </html>
//       `,
//     });
//   } catch (error) {
//     console.error(`Failed to send user contact emails:`, error);
//     throw error;
//   }
// };

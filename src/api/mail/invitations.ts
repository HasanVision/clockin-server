// import { Locale } from "../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "./email.service";

// const domain = process.env["DOMAIN"];

// type EmailLocale = Locale;

// const currentYear = new Date().getFullYear();

// type InvitationTemplate = {
//   invitedSubject: string;
//   existingSubject: string;

//   invitedTitle: string;
//   existingTitle: string;

//   greeting: string;

//   invitedMessage: string;
//   existingMessage: string;

//   invitedButton: string;
//   existingButton: string;

//   alternativeText: string;

//   expiryTitle: string;
//   expiryText: string;

//   securityNotice: string;
//   supportText: string;

//   welcomeText: string;

//   regards: string;
//   footer: string;
// };

// const templates: Record<string, InvitationTemplate> = {
//   en: {
//     invitedSubject: "You are invited to join YouClockIn",
//     existingSubject: "You have joined a new workplace on YouClockIn",

//     invitedTitle: "You are invited",
//     existingTitle: "Welcome to your new workplace",

//     greeting: "Hello,",

//     invitedMessage:
//       "You have been invited to join a workplace on YouClockIn. Create your account to access schedules, attendance tracking, payroll visibility, and workforce updates.",

//     existingMessage:
//       "You have been added to a new workplace on YouClockIn. Sign in to view your schedules, attendance records, and workplace updates.",

//     invitedButton: "Create account",
//     existingButton: "Open workspace",

//     alternativeText:
//       "If the button does not work, copy and paste this secure link into your browser:",

//     expiryTitle: "Invitation expires",
//     expiryText: "This invitation link is valid for 24 hours.",

//     securityNotice:
//       "If you were not expecting this invitation, you can safely ignore this email or contact support.",

//     supportText: "Contact support",

//     welcomeText:
//       "We are excited to have you onboard and look forward to working together.",

//     regards: "Best regards,<br />The YouClockIn Team",

//     footer: `© ${currentYear} YouClockIn. All rights reserved.`,
//   },

//   fr: {
//     invitedSubject: "Vous êtes invité à rejoindre YouClockIn",
//     existingSubject:
//       "Vous avez rejoint un nouveau lieu de travail sur YouClockIn",

//     invitedTitle: "Vous êtes invité",
//     existingTitle: "Bienvenue dans votre nouveau lieu de travail",

//     greeting: "Bonjour,",

//     invitedMessage:
//       "Vous avez été invité à rejoindre un lieu de travail sur YouClockIn. Créez votre compte pour accéder aux horaires, au suivi de présence et aux informations de paie.",

//     existingMessage:
//       "Vous avez été ajouté à un nouveau lieu de travail sur YouClockIn. Connectez-vous pour consulter vos horaires et mises à jour.",

//     invitedButton: "Créer un compte",
//     existingButton: "Ouvrir l'espace de travail",

//     alternativeText:
//       "Si le bouton ne fonctionne pas, copiez et collez ce lien sécurisé dans votre navigateur :",

//     expiryTitle: "Expiration de l'invitation",
//     expiryText: "Ce lien d'invitation est valide pendant 24 heures.",

//     securityNotice:
//       "Si vous ne vous attendiez pas à cette invitation, vous pouvez ignorer cet email ou contacter le support.",

//     supportText: "Contacter le support",

//     welcomeText:
//       "Nous sommes ravis de vous accueillir et impatients de travailler avec vous.",

//     regards: "Cordialement,<br />L'équipe YouClockIn",

//     footer: `© ${currentYear} YouClockIn. Tous droits réservés.`,
//   },

//   ar: {
//     invitedSubject: "تمت دعوتك للانضمام إلى YouClockIn",
//     existingSubject: "لقد انضممت إلى مكان عمل جديد على YouClockIn",

//     invitedTitle: "تمت دعوتك",
//     existingTitle: "مرحباً بك في مكان عملك الجديد",

//     greeting: "مرحباً،",

//     invitedMessage:
//       "تمت دعوتك للانضمام إلى مكان عمل على YouClockIn. أنشئ حسابك للوصول إلى الجداول، الحضور، ومعلومات الرواتب.",

//     existingMessage:
//       "تمت إضافتك إلى مكان عمل جديد على YouClockIn. سجّل الدخول لعرض الجداول والتحديثات.",

//     invitedButton: "إنشاء حساب",
//     existingButton: "فتح مساحة العمل",

//     alternativeText:
//       "إذا لم يعمل الزر، انسخ هذا الرابط الآمن والصقه في متصفحك:",

//     expiryTitle: "انتهاء الدعوة",
//     expiryText: "رابط الدعوة صالح لمدة 24 ساعة.",

//     securityNotice:
//       "إذا لم تكن تتوقع هذه الدعوة، يمكنك تجاهل هذا البريد الإلكتروني أو التواصل مع الدعم.",

//     supportText: "تواصل مع الدعم",

//     welcomeText: "يسعدنا انضمامك إلينا ونتطلع للعمل معاً.",

//     regards: "أطيب التحيات،<br />فريق YouClockIn",

//     footer: `© ${currentYear} YouClockIn. جميع الحقوق محفوظة.`,
//   },

//   tr: {
//     invitedSubject: "YouClockIn platformuna davet edildiniz",
//     existingSubject: "YouClockIn üzerinde yeni bir iş yerine katıldınız",

//     invitedTitle: "Davet edildiniz",
//     existingTitle: "Yeni iş yerinize hoş geldiniz",

//     greeting: "Merhaba,",

//     invitedMessage:
//       "YouClockIn üzerinde bir iş yerine katılmanız için davet edildiniz. Hesabınızı oluşturarak vardiyalarınıza ve iş gücü araçlarına erişebilirsiniz.",

//     existingMessage:
//       "YouClockIn üzerinde yeni bir iş yerine eklendiniz. Vardiyalarınızı ve güncellemeleri görmek için giriş yapın.",

//     invitedButton: "Hesap oluştur",
//     existingButton: "Çalışma alanını aç",

//     alternativeText:
//       "Buton çalışmazsa, bu güvenli bağlantıyı tarayıcınıza yapıştırın:",

//     expiryTitle: "Davet süresi",
//     expiryText: "Bu davet bağlantısı 24 saat boyunca geçerlidir.",

//     securityNotice:
//       "Bu daveti beklemiyorsanız bu e-postayı yok sayabilir veya destek ekibiyle iletişime geçebilirsiniz.",

//     supportText: "Destek ile iletişime geç",

//     welcomeText: "Aramıza katıldığınız için mutluyuz.",

//     regards: "Saygılarımızla,<br />YouClockIn Ekibi",

//     footer: `© ${currentYear} YouClockIn. Tüm hakları saklıdır.`,
//   },

//   es: {
//     invitedSubject: "Ha sido invitado a unirse a YouClockIn",
//     existingSubject: "Se ha unido a un nuevo lugar de trabajo en YouClockIn",

//     invitedTitle: "Está invitado",
//     existingTitle: "Bienvenido a su nuevo lugar de trabajo",

//     greeting: "Hola,",

//     invitedMessage:
//       "Ha sido invitado a unirse a un lugar de trabajo en YouClockIn. Cree su cuenta para acceder a horarios y herramientas laborales.",

//     existingMessage:
//       "Ha sido agregado a un nuevo lugar de trabajo en YouClockIn. Inicie sesión para ver sus horarios y actualizaciones.",

//     invitedButton: "Crear cuenta",
//     existingButton: "Abrir espacio de trabajo",

//     alternativeText:
//       "Si el botón no funciona, copie y pegue este enlace seguro en su navegador:",

//     expiryTitle: "La invitación vence",
//     expiryText: "Este enlace de invitación es válido durante 24 horas.",

//     securityNotice:
//       "Si no esperaba esta invitación, puede ignorar este correo o contactar a soporte.",

//     supportText: "Contactar soporte",

//     welcomeText: "Estamos felices de tenerle con nosotros.",

//     regards: "Atentamente,<br />El equipo de YouClockIn",

//     footer: `© ${currentYear} YouClockIn. Todos los derechos reservados.`,
//   },

//   de: {
//     invitedSubject: "Sie wurden zu YouClockIn eingeladen",
//     existingSubject:
//       "Sie sind einem neuen Arbeitsplatz bei YouClockIn beigetreten",

//     invitedTitle: "Sie wurden eingeladen",
//     existingTitle: "Willkommen an Ihrem neuen Arbeitsplatz",

//     greeting: "Hallo,",

//     invitedMessage:
//       "Sie wurden eingeladen, einem Arbeitsplatz bei YouClockIn beizutreten. Erstellen Sie Ihr Konto, um auf Dienstpläne und Arbeitswerkzeuge zuzugreifen.",

//     existingMessage:
//       "Sie wurden zu einem neuen Arbeitsplatz bei YouClockIn hinzugefügt. Melden Sie sich an, um Ihre Dienstpläne und Updates anzuzeigen.",

//     invitedButton: "Konto erstellen",
//     existingButton: "Arbeitsbereich öffnen",

//     alternativeText:
//       "Wenn die Schaltfläche nicht funktioniert, kopieren Sie diesen sicheren Link in Ihren Browser:",

//     expiryTitle: "Einladung läuft ab",
//     expiryText: "Dieser Einladungslink ist 24 Stunden gültig.",

//     securityNotice:
//       "Wenn Sie diese Einladung nicht erwartet haben, können Sie diese E-Mail ignorieren oder den Support kontaktieren.",

//     supportText: "Support kontaktieren",

//     welcomeText: "Wir freuen uns, Sie an Bord zu haben.",

//     regards: "Mit freundlichen Grüßen,<br />Das YouClockIn Team",

//     footer: `© ${currentYear} YouClockIn. Alle Rechte vorbehalten.`,
//   },
// };

// function getTemplate(locale: EmailLocale): InvitationTemplate {
//   return templates[locale] ?? templates["en"];
// }

// function buildEmailLayout(
//   locale: EmailLocale,
//   title: string,
//   body: string,
// ): string {
//   const template = getTemplate(locale);

//   const isRTL = locale === "ar";
//   const direction = isRTL ? "rtl" : "ltr";
//   const textAlign = isRTL ? "right" : "left";

//   return `
//   <!doctype html>
//   <html lang="${locale}" dir="${direction}">
//     <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,'Segoe UI',sans-serif;color:#181c23;">
//       <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fb;padding:24px 12px;">
//         <tr>
//           <td align="center">
//             <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #dde2f4;">

//               <tr>
//                 <td style="background:#005bc0;padding:28px 24px;text-align:center;color:#ffffff;">
//                   <div style="font-size:14px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
//                     YouClockIn
//                   </div>

//                   <h1 style="margin:10px 0 0;font-size:30px;line-height:1.15;font-weight:900;">
//                     ${title}
//                   </h1>
//                 </td>
//               </tr>

//               <tr>
//                 <td style="padding:28px 24px;text-align:${textAlign};">
//                   ${body}
//                 </td>
//               </tr>

//               <tr>
//                 <td style="background:#f1f3fe;padding:16px 24px;text-align:center;border-top:1px solid #dde2f4;">
//                   <p style="margin:0;font-size:12px;line-height:1.6;color:#717786;">
//                     ${template.footer}
//                   </p>
//                 </td>
//               </tr>

//             </table>
//           </td>
//         </tr>
//       </table>
//     </body>
//   </html>
//   `;
// }

// export const sendBTEinvitationEmail = async (
//   email: string,
//   token: string,
//   locale: EmailLocale,
// ): Promise<void> => {
//   try {
//     if (!domain) {
//       throw new Error("DOMAIN environment variable is not configured");
//     }

//     const template = getTemplate(locale);

//     const magicLink = `${domain}/auth/register-invite?token=${encodeURIComponent(
//       token,
//     )}`;

//     const html = buildEmailLayout(
//       locale,
//       template.invitedTitle,
//       `
//       <p style="margin:0 0 16px;font-size:16px;line-height:1.7;">
//         ${template.greeting}
//       </p>

//       <p style="margin:0 0 22px;font-size:16px;line-height:1.7;">
//         ${template.invitedMessage}
//       </p>

//       <div style="text-align:center;margin:30px 0;">
//         <a href="${magicLink}" style="
//           display:inline-block;
//           padding:16px 28px;
//           border-radius:999px;
//           background:#005bc0;
//           color:#ffffff;
//           font-size:16px;
//           font-weight:900;
//           text-decoration:none;
//         ">
//           ${template.invitedButton}
//         </a>
//       </div>

//       <div style="margin:22px 0;padding:16px;border-radius:14px;background:#f1f3fe;border:1px solid #dde2f4;">
//         <p style="margin:0 0 10px;font-size:14px;font-weight:800;color:#414754;">
//           ${template.alternativeText}
//         </p>

//         <p style="margin:0;font-size:12px;color:#005bc0;word-break:break-all;">
//           ${magicLink}
//         </p>
//       </div>

//       <div style="margin:20px 0;padding:16px;border-radius:14px;background:#fff7e8;border:1px solid #ffd89b;">
//         <p style="margin:0 0 6px;font-size:14px;font-weight:900;color:#5b3a00;">
//           ${template.expiryTitle}
//         </p>

//         <p style="margin:0;font-size:14px;line-height:1.7;color:#5b3a00;">
//           ${template.expiryText}
//         </p>
//       </div>

//       <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#414754;">
//         ${template.securityNotice}
//         <br />
//         <a href="mailto:support@youclockin.com" style="color:#005bc0;font-weight:800;text-decoration:none;">
//           ${template.supportText}
//         </a>
//       </p>

//       <p style="margin:0 0 18px;font-size:15px;line-height:1.7;">
//         ${template.welcomeText}
//       </p>

//       <p style="margin:0;font-size:15px;line-height:1.7;">
//         ${template.regards}
//       </p>
//       `,
//     );
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }

//     await resend.emails.send({
//       from: "YouClockIn <invitation@youclockin.com>",
//       to: email,
//       subject: template.invitedSubject,
//       html,
//     });
//   } catch (error) {
//     console.error(`Failed to send invitation email to ${email}:`, error);
//     throw error;
//   }
// };

// export const ExistingUserInvitationEmail = async (
//   email: string,
//   profileName: string,
//   businessName: string,
//   token: string,
//   locale: EmailLocale = "en",
// ): Promise<void> => {
//   try {
//     if (!domain) {
//       throw new Error("DOMAIN environment variable is not configured");
//     }

//     const template = getTemplate(locale);

//     const workspaceLink = `${domain}`;

//     const html = buildEmailLayout(
//       locale,
//       template.existingTitle,
//       `
//       <p style="margin:0 0 16px;font-size:16px;line-height:1.7;">
//         ${template.greeting}
//       </p>

//       <p style="margin:0 0 22px;font-size:16px;line-height:1.7;">
//         <strong>${profileName}</strong>,
//         ${template.existingMessage}
//       </p>

//       <div style="
//         margin:18px 0;
//         padding:18px;
//         border-radius:16px;
//         background:#f1f3fe;
//         border:1px solid #dde2f4;
//       ">
//         <p style="margin:0 0 8px;font-size:13px;color:#717786;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">
//           Workplace
//         </p>

//         <p style="margin:0;font-size:22px;font-weight:900;color:#181c23;">
//           ${businessName}
//         </p>
//       </div>

//       <div style="text-align:center;margin:30px 0;">
//         <a href="${workspaceLink}" style="
//           display:inline-block;
//           padding:16px 28px;
//           border-radius:999px;
//           background:#005bc0;
//           color:#ffffff;
//           font-size:16px;
//           font-weight:900;
//           text-decoration:none;
//         ">
//           ${template.existingButton}
//         </a>
//       </div>

//       <div style="margin:22px 0;padding:16px;border-radius:14px;background:#f1f3fe;border:1px solid #dde2f4;">
//         <p style="margin:0 0 10px;font-size:14px;font-weight:800;color:#414754;">
//           ${template.alternativeText}
//         </p>

//         <p style="margin:0;font-size:12px;color:#005bc0;word-break:break-all;">
//           ${workspaceLink}
//         </p>
//       </div>

//       <p style="margin:0 0 18px;font-size:15px;line-height:1.7;">
//         ${template.welcomeText}
//       </p>

//       <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#414754;">
//         <a href="mailto:support@youclockin.com" style="color:#005bc0;font-weight:800;text-decoration:none;">
//           ${template.supportText}
//         </a>
//       </p>

//       <p style="margin:0;font-size:15px;line-height:1.7;">
//         ${template.regards}
//       </p>
//       `,
//     );
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }

//     await resend.emails.send({
//       from: "YouClockIn <invitation@youclockin.com>",
//       to: email,
//       subject: `${profileName} · ${businessName}`,
//       html,
//     });
//   } catch (error) {
//     console.error(
//       `Failed to send existing user invitation email to ${email}:`,
//       error,
//     );
//     throw error;
//   }
// };

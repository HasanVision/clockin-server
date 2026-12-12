// import { Locale } from "../../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "../email.service";

// type EmailLocale = Locale | "de" | "es";

// type RecoveryOtpTemplate = {
//   subject: string;
//   preheader: string;
//   title: string;
//   greeting: string;
//   otpMessage: string;
//   instructions: string;
//   important: string;
//   validity: string;
//   securityNotice: string;
//   supportText: string;
//   regards: string;
//   footer: string;
// };

// const currentYear = new Date().getFullYear();

// const emailTemplates: Record<string, RecoveryOtpTemplate> = {
//   en: {
//     subject: "Verify your recovery YouClockIn email",
//     preheader: "Use this 6-digit code to verify your recovery email address.",
//     title: "Verify your recovery email",
//     greeting: "Hello,",
//     otpMessage: "Use this one-time code to verify your recovery email address:",
//     instructions:
//       "Enter this code in YouClockIn to confirm your recovery email address.",
//     important: "Important:",
//     validity: "This code is valid for 10 minutes.",
//     securityNotice:
//       "If you did not request this recovery email change, you can safely ignore this email or contact support.",
//     supportText: "Contact support",
//     regards: "Best regards,<br />The YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. All rights reserved.`,
//   },

//   fr: {
//     subject: "Vérifiez votre email de récupération YouClockIn",
//     preheader:
//       "Utilisez ce code à 6 chiffres pour vérifier votre adresse email de récupération.",
//     title: "Vérifiez votre email de récupération",
//     greeting: "Bonjour,",
//     otpMessage:
//       "Utilisez ce code à usage unique pour vérifier votre adresse email de récupération :",
//     instructions:
//       "Entrez ce code dans YouClockIn pour confirmer votre adresse email de récupération.",
//     important: "Important :",
//     validity: "Ce code est valide pendant 10 minutes.",
//     securityNotice:
//       "Si vous n'avez pas demandé ce changement d'email de récupération, vous pouvez ignorer cet email ou contacter le support.",
//     supportText: "Contacter le support",
//     regards: "Cordialement,<br />L'équipe YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Tous droits réservés.`,
//   },

//   ar: {
//     subject: "تحقق من بريد الاسترداد في YouClockIn",
//     preheader: "استخدم هذا الرمز المكون من 6 أرقام للتحقق من بريد الاسترداد.",
//     title: "تحقق من بريد الاسترداد",
//     greeting: "مرحباً،",
//     otpMessage: "استخدم رمز التحقق لمرة واحدة لتأكيد بريد الاسترداد:",
//     instructions: "أدخل هذا الرمز في YouClockIn لتأكيد عنوان بريد الاسترداد.",
//     important: "مهم:",
//     validity: "هذا الرمز صالح لمدة 10 دقائق.",
//     securityNotice:
//       "إذا لم تطلب تغيير بريد الاسترداد، يمكنك تجاهل هذا البريد أو التواصل مع الدعم.",
//     supportText: "تواصل مع الدعم",
//     regards: "أطيب التحيات،<br />فريق YouClockIn",
//     footer: `© ${currentYear} YouClockIn. جميع الحقوق محفوظة.`,
//   },

//   tr: {
//     subject: "YouClockIn kurtarma e-postanızı doğrulayın",
//     preheader:
//       "Kurtarma e-posta adresinizi doğrulamak için bu 6 haneli kodu kullanın.",
//     title: "Kurtarma e-postanızı doğrulayın",
//     greeting: "Merhaba,",
//     otpMessage:
//       "Kurtarma e-posta adresinizi doğrulamak için bu tek kullanımlık kodu kullanın:",
//     instructions:
//       "Kurtarma e-posta adresinizi onaylamak için bu kodu YouClockIn içinde girin.",
//     important: "Önemli:",
//     validity: "Bu kod 10 dakika boyunca geçerlidir.",
//     securityNotice:
//       "Bu kurtarma e-postası değişikliğini siz talep etmediyseniz, bu e-postayı yok sayabilir veya destek ekibiyle iletişime geçebilirsiniz.",
//     supportText: "Destek ile iletişime geç",
//     regards: "Saygılarımızla,<br />YouClockIn Ekibi",
//     footer: `© ${currentYear} YouClockIn. Tüm hakları saklıdır.`,
//   },

//   es: {
//     subject: "Verifique su correo de recuperación de YouClockIn",
//     preheader:
//       "Use este código de 6 dígitos para verificar su correo de recuperación.",
//     title: "Verifique su correo de recuperación",
//     greeting: "Hola,",
//     otpMessage:
//       "Use este código de un solo uso para verificar su correo de recuperación:",
//     instructions:
//       "Ingrese este código en YouClockIn para confirmar su correo de recuperación.",
//     important: "Importante:",
//     validity: "Este código es válido durante 10 minutos.",
//     securityNotice:
//       "Si usted no solicitó este cambio de correo de recuperación, puede ignorar este correo o contactar a soporte.",
//     supportText: "Contactar soporte",
//     regards: "Atentamente,<br />El equipo de YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Todos los derechos reservados.`,
//   },

//   de: {
//     subject: "Bestätigen Sie Ihre YouClockIn-Wiederherstellungs-E-Mail",
//     preheader:
//       "Verwenden Sie diesen 6-stelligen Code, um Ihre Wiederherstellungs-E-Mail-Adresse zu bestätigen.",
//     title: "Wiederherstellungs-E-Mail bestätigen",
//     greeting: "Hallo,",
//     otpMessage:
//       "Verwenden Sie diesen Einmalcode, um Ihre Wiederherstellungs-E-Mail-Adresse zu bestätigen:",
//     instructions:
//       "Geben Sie diesen Code in YouClockIn ein, um Ihre Wiederherstellungs-E-Mail-Adresse zu bestätigen.",
//     important: "Wichtig:",
//     validity: "Dieser Code ist 10 Minuten gültig.",
//     securityNotice:
//       "Wenn Sie diese Änderung der Wiederherstellungs-E-Mail nicht angefordert haben, können Sie diese E-Mail ignorieren oder den Support kontaktieren.",
//     supportText: "Support kontaktieren",
//     regards: "Mit freundlichen Grüßen,<br />Das YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. Alle Rechte vorbehalten.`,
//   },
// };

// function getTemplate(locale: EmailLocale): RecoveryOtpTemplate {
//   return emailTemplates[locale] ?? emailTemplates["en"];
// }

// function buildRecoveryOtpHtml(token: string, locale: EmailLocale): string {
//   const template = getTemplate(locale);
//   const isRTL = locale === "ar";
//   const direction = isRTL ? "rtl" : "ltr";
//   const textAlign = isRTL ? "right" : "left";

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
              
//               <tr>
//                 <td style="background:#005bc0;padding:28px 24px;text-align:center;color:#ffffff;">
//                   <div style="font-size:14px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
//                     YouClockIn
//                   </div>
//                   <h1 style="margin:10px 0 0;font-size:28px;line-height:1.15;font-weight:900;">
//                     ${template.title}
//                   </h1>
//                 </td>
//               </tr>

//               <tr>
//                 <td style="padding:28px 24px;text-align:${textAlign};">
//                   <p style="margin:0 0 16px;font-size:16px;line-height:1.7;">
//                     ${template.greeting}
//                   </p>

//                   <p style="margin:0 0 18px;font-size:16px;line-height:1.7;">
//                     ${template.otpMessage}
//                   </p>

//                   <div style="text-align:center;margin:28px 0;">
//                     <div style="
//                       display:inline-block;
//                       padding:18px 28px;
//                       border-radius:16px;
//                       background:#d8e2ff;
//                       color:#004493;
//                       font-family:'Courier New',monospace;
//                       font-size:34px;
//                       font-weight:900;
//                       letter-spacing:0.18em;
//                     ">
//                       ${token}
//                     </div>
//                   </div>

//                   <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#414754;">
//                     ${template.instructions}
//                   </p>

//                   <div style="margin:20px 0;padding:16px;border-radius:14px;background:#fff7e8;border:1px solid #ffd89b;">
//                     <p style="margin:0;font-size:14px;line-height:1.7;color:#5b3a00;">
//                       <strong>${template.important}</strong> ${template.validity}
//                     </p>
//                   </div>

//                   <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#414754;">
//                     ${template.securityNotice}
//                     <br />
//                     <a href="mailto:support@youclockin.com" style="color:#005bc0;font-weight:800;text-decoration:none;">
//                       ${template.supportText}
//                     </a>
//                   </p>

//                   <p style="margin:0;font-size:15px;line-height:1.7;color:#181c23;">
//                     ${template.regards}
//                   </p>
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

// export const sendRecoveryOTPEmailVerification = async (
//   email: string,
//   token: string,
//   locale: EmailLocale = "en",
// ): Promise<void> => {
//   try {
//     const template = getTemplate(locale);
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }
//     await resend.emails.send({
//       from: "YouClockIn <verify-otp@youclockin.com>",
//       to: email,
//       subject: template.subject,
//       html: buildRecoveryOtpHtml(token, locale),
//     });
//   } catch (error) {
//     console.error(`Failed to send recovery email OTP to ${email}:`, error);
//     throw error;
//   }
// };

// import { Locale } from "../../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "../email.service";

// type EmailLocale = Locale | "de" | "es";

// type ResetPasswordTemplate = {
//   subject: string;
//   preheader: string;
//   title: string;
//   greeting: string;
//   message: string;
//   buttonText: string;
//   alternativeText: string;
//   expiryTitle: string;
//   expiryNote: string;
//   securityNotice: string;
//   supportText: string;
//   regards: string;
//   footer: string;
// };

// const currentYear = new Date().getFullYear();

// const emailTemplates: Record<string, ResetPasswordTemplate> = {
//   en: {
//     subject: "Reset your YouClockIn password",
//     preheader:
//       "Use this secure link to create a new password for your YouClockIn account.",
//     title: "Reset your password",
//     greeting: "Hello,",
//     message:
//       "We received a request to reset your YouClockIn password. Use the button below to create a new password.",
//     buttonText: "Reset password",
//     alternativeText:
//       "If the button does not work, copy and paste this secure link into your browser:",
//     expiryTitle: "Link expires",
//     expiryNote: "This password reset link is valid for 1 hour.",
//     securityNotice:
//       "If you did not request a password reset, you can safely ignore this email or contact support.",
//     supportText: "Contact support",
//     regards: "Best regards,<br />The YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. All rights reserved.`,
//   },

//   fr: {
//     subject: "Réinitialisez votre mot de passe YouClockIn",
//     preheader:
//       "Utilisez ce lien sécurisé pour créer un nouveau mot de passe pour votre compte YouClockIn.",
//     title: "Réinitialisez votre mot de passe",
//     greeting: "Bonjour,",
//     message:
//       "Nous avons reçu une demande de réinitialisation de votre mot de passe YouClockIn. Utilisez le bouton ci-dessous pour créer un nouveau mot de passe.",
//     buttonText: "Réinitialiser le mot de passe",
//     alternativeText:
//       "Si le bouton ne fonctionne pas, copiez et collez ce lien sécurisé dans votre navigateur :",
//     expiryTitle: "Expiration du lien",
//     expiryNote: "Ce lien de réinitialisation est valide pendant 1 heure.",
//     securityNotice:
//       "Si vous n'avez pas demandé cette réinitialisation, vous pouvez ignorer cet email ou contacter le support.",
//     supportText: "Contacter le support",
//     regards: "Cordialement,<br />L'équipe YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Tous droits réservés.`,
//   },

//   ar: {
//     subject: "إعادة تعيين كلمة مرور YouClockIn",
//     preheader:
//       "استخدم هذا الرابط الآمن لإنشاء كلمة مرور جديدة لحسابك في YouClockIn.",
//     title: "إعادة تعيين كلمة المرور",
//     greeting: "مرحباً،",
//     message:
//       "تلقينا طلباً لإعادة تعيين كلمة مرور حسابك في YouClockIn. استخدم الزر أدناه لإنشاء كلمة مرور جديدة.",
//     buttonText: "إعادة تعيين كلمة المرور",
//     alternativeText:
//       "إذا لم يعمل الزر، انسخ هذا الرابط الآمن والصقه في متصفحك:",
//     expiryTitle: "انتهاء صلاحية الرابط",
//     expiryNote: "رابط إعادة تعيين كلمة المرور صالح لمدة ساعة واحدة.",
//     securityNotice:
//       "إذا لم تطلب إعادة تعيين كلمة المرور، يمكنك تجاهل هذا البريد الإلكتروني أو التواصل مع الدعم.",
//     supportText: "تواصل مع الدعم",
//     regards: "أطيب التحيات،<br />فريق YouClockIn",
//     footer: `© ${currentYear} YouClockIn. جميع الحقوق محفوظة.`,
//   },

//   tr: {
//     subject: "YouClockIn şifrenizi sıfırlayın",
//     preheader:
//       "YouClockIn hesabınız için yeni bir şifre oluşturmak üzere bu güvenli bağlantıyı kullanın.",
//     title: "Şifrenizi sıfırlayın",
//     greeting: "Merhaba,",
//     message:
//       "YouClockIn şifrenizi sıfırlamak için bir talep aldık. Yeni bir şifre oluşturmak için aşağıdaki butonu kullanın.",
//     buttonText: "Şifreyi sıfırla",
//     alternativeText:
//       "Buton çalışmazsa, bu güvenli bağlantıyı kopyalayıp tarayıcınıza yapıştırın:",
//     expiryTitle: "Bağlantı süresi",
//     expiryNote: "Bu şifre sıfırlama bağlantısı 1 saat boyunca geçerlidir.",
//     securityNotice:
//       "Şifre sıfırlama talebinde bulunmadıysanız, bu e-postayı yok sayabilir veya destek ekibiyle iletişime geçebilirsiniz.",
//     supportText: "Destek ile iletişime geç",
//     regards: "Saygılarımızla,<br />YouClockIn Ekibi",
//     footer: `© ${currentYear} YouClockIn. Tüm hakları saklıdır.`,
//   },

//   es: {
//     subject: "Restablezca su contraseña de YouClockIn",
//     preheader:
//       "Use este enlace seguro para crear una nueva contraseña para su cuenta de YouClockIn.",
//     title: "Restablezca su contraseña",
//     greeting: "Hola,",
//     message:
//       "Recibimos una solicitud para restablecer su contraseña de YouClockIn. Use el botón de abajo para crear una nueva contraseña.",
//     buttonText: "Restablecer contraseña",
//     alternativeText:
//       "Si el botón no funciona, copie y pegue este enlace seguro en su navegador:",
//     expiryTitle: "El enlace vence",
//     expiryNote:
//       "Este enlace de restablecimiento de contraseña es válido durante 1 hora.",
//     securityNotice:
//       "Si no solicitó restablecer su contraseña, puede ignorar este correo o contactar a soporte.",
//     supportText: "Contactar soporte",
//     regards: "Atentamente,<br />El equipo de YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Todos los derechos reservados.`,
//   },

//   de: {
//     subject: "Setzen Sie Ihr YouClockIn-Passwort zurück",
//     preheader:
//       "Verwenden Sie diesen sicheren Link, um ein neues Passwort für Ihr YouClockIn-Konto zu erstellen.",
//     title: "Passwort zurücksetzen",
//     greeting: "Hallo,",
//     message:
//       "Wir haben eine Anfrage zum Zurücksetzen Ihres YouClockIn-Passworts erhalten. Verwenden Sie die Schaltfläche unten, um ein neues Passwort zu erstellen.",
//     buttonText: "Passwort zurücksetzen",
//     alternativeText:
//       "Wenn die Schaltfläche nicht funktioniert, kopieren Sie diesen sicheren Link und fügen Sie ihn in Ihren Browser ein:",
//     expiryTitle: "Link läuft ab",
//     expiryNote:
//       "Dieser Link zum Zurücksetzen des Passworts ist 1 Stunde gültig.",
//     securityNotice:
//       "Wenn Sie keine Passwortzurücksetzung angefordert haben, können Sie diese E-Mail ignorieren oder den Support kontaktieren.",
//     supportText: "Support kontaktieren",
//     regards: "Mit freundlichen Grüßen,<br />Das YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. Alle Rechte vorbehalten.`,
//   },
// };

// function getTemplate(locale: EmailLocale): ResetPasswordTemplate {
//   return emailTemplates[locale] ?? emailTemplates["en"];
// }

// function buildResetPasswordHtml(
//   resetLink: string,
//   locale: EmailLocale,
// ): string {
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

//                   <p style="margin:0 0 22px;font-size:16px;line-height:1.7;color:#181c23;">
//                     ${template.message}
//                   </p>

//                   <div style="text-align:center;margin:30px 0;">
//                     <a href="${resetLink}" style="
//                       display:inline-block;
//                       padding:16px 28px;
//                       border-radius:999px;
//                       background:#005bc0;
//                       color:#ffffff;
//                       font-size:16px;
//                       font-weight:900;
//                       text-decoration:none;
//                     ">
//                       ${template.buttonText}
//                     </a>
//                   </div>

//                   <div style="margin:22px 0;padding:16px;border-radius:14px;background:#f1f3fe;border:1px solid #dde2f4;">
//                     <p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#414754;font-weight:800;">
//                       ${template.alternativeText}
//                     </p>

//                     <p style="margin:0;font-size:12px;line-height:1.6;color:#005bc0;word-break:break-all;">
//                       ${resetLink}
//                     </p>
//                   </div>

//                   <div style="margin:20px 0;padding:16px;border-radius:14px;background:#fff7e8;border:1px solid #ffd89b;">
//                     <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#5b3a00;font-weight:900;">
//                       ${template.expiryTitle}
//                     </p>

//                     <p style="margin:0;font-size:14px;line-height:1.7;color:#5b3a00;">
//                       ${template.expiryNote}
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

// export const sendResetPasswordEmail = async (
//   email: string,
//   token: string,
//   locale: EmailLocale = "en",
// ): Promise<void> => {
//   const domain = process.env["DOMAIN"];
//   const resend = getResend();
//   if (!resend) {
//     console.log("Email not sent - RESEND_API_KEY not configured");
//     return;
//   }

//   try {
//     if (!domain) {
//       throw new Error("DOMAIN environment variable is not configured");
//     }

//     const resetLink = `${domain}/auth/new-password?token=${encodeURIComponent(
//       token,
//     )}`;

//     const template = getTemplate(locale);

//     await resend.emails.send({
//       from: "YouClockIn <reset-password@youclockin.com>",
//       to: email,
//       subject: template.subject,
//       html: buildResetPasswordHtml(resetLink, locale),
//     });
//   } catch (error) {
//     console.error(`Failed to send reset password email to ${email}:`, error);
//     throw error;
//   }
// };

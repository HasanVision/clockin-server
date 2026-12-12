// import { Locale } from "../../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "../email.service";

// type EmailLocale = Locale | "de" | "es";

// type PasswordResetSuccessTemplate = {
//   subject: string;
//   preheader: string;
//   title: string;
//   greeting: string;
//   message: string;
//   securityTitle: string;
//   securityNotice: string;
//   supportText: string;
//   regards: string;
//   footer: string;
// };

// const currentYear = new Date().getFullYear();

// const emailTemplates: Record<string, PasswordResetSuccessTemplate> = {
//   en: {
//     subject: "Your YouClockIn password was reset",
//     preheader:
//       "This is a confirmation that your YouClockIn password was changed successfully.",
//     title: "Password reset successful",
//     greeting: "Hello,",
//     message: "Your YouClockIn account password has been reset successfully.",
//     securityTitle: "Security notice",
//     securityNotice:
//       "If you made this change, no further action is needed. If you did not request this password reset, contact support immediately.",
//     supportText: "Contact support",
//     regards: "Best regards,<br />The YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. All rights reserved.`,
//   },

//   fr: {
//     subject: "Votre mot de passe YouClockIn a été réinitialisé",
//     preheader:
//       "Ceci confirme que votre mot de passe YouClockIn a été modifié avec succès.",
//     title: "Mot de passe réinitialisé",
//     greeting: "Bonjour,",
//     message:
//       "Le mot de passe de votre compte YouClockIn a été réinitialisé avec succès.",
//     securityTitle: "Avis de sécurité",
//     securityNotice:
//       "Si vous avez effectué ce changement, aucune autre action n'est nécessaire. Si vous n'avez pas demandé cette réinitialisation, contactez immédiatement le support.",
//     supportText: "Contacter le support",
//     regards: "Cordialement,<br />L'équipe YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Tous droits réservés.`,
//   },

//   ar: {
//     subject: "تمت إعادة تعيين كلمة مرور YouClockIn",
//     preheader: "هذا تأكيد بأن كلمة مرور حسابك في YouClockIn تم تغييرها بنجاح.",
//     title: "تمت إعادة تعيين كلمة المرور بنجاح",
//     greeting: "مرحباً،",
//     message: "تمت إعادة تعيين كلمة مرور حسابك في YouClockIn بنجاح.",
//     securityTitle: "تنبيه أمني",
//     securityNotice:
//       "إذا قمت بهذا التغيير، فلا حاجة لاتخاذ أي إجراء إضافي. إذا لم تطلب إعادة تعيين كلمة المرور، يرجى التواصل مع الدعم فوراً.",
//     supportText: "تواصل مع الدعم",
//     regards: "أطيب التحيات،<br />فريق YouClockIn",
//     footer: `© ${currentYear} YouClockIn. جميع الحقوق محفوظة.`,
//   },

//   tr: {
//     subject: "YouClockIn şifreniz sıfırlandı",
//     preheader:
//       "Bu e-posta, YouClockIn şifrenizin başarıyla değiştirildiğini onaylar.",
//     title: "Şifre sıfırlama başarılı",
//     greeting: "Merhaba,",
//     message: "YouClockIn hesabınızın şifresi başarıyla sıfırlandı.",
//     securityTitle: "Güvenlik bildirimi",
//     securityNotice:
//       "Bu değişikliği siz yaptıysanız başka bir işlem gerekmez. Bu şifre sıfırlama işlemini siz talep etmediyseniz, derhal destek ekibiyle iletişime geçin.",
//     supportText: "Destek ile iletişime geç",
//     regards: "Saygılarımızla,<br />YouClockIn Ekibi",
//     footer: `© ${currentYear} YouClockIn. Tüm hakları saklıdır.`,
//   },

//   es: {
//     subject: "Su contraseña de YouClockIn fue restablecida",
//     preheader:
//       "Esta es una confirmación de que su contraseña de YouClockIn se cambió correctamente.",
//     title: "Contraseña restablecida",
//     greeting: "Hola,",
//     message:
//       "La contraseña de su cuenta de YouClockIn se restableció correctamente.",
//     securityTitle: "Aviso de seguridad",
//     securityNotice:
//       "Si usted realizó este cambio, no necesita hacer nada más. Si no solicitó este restablecimiento de contraseña, contacte a soporte inmediatamente.",
//     supportText: "Contactar soporte",
//     regards: "Atentamente,<br />El equipo de YouClockIn",
//     footer: `© ${currentYear} YouClockIn. Todos los derechos reservados.`,
//   },

//   de: {
//     subject: "Ihr YouClockIn-Passwort wurde zurückgesetzt",
//     preheader:
//       "Dies ist eine Bestätigung, dass Ihr YouClockIn-Passwort erfolgreich geändert wurde.",
//     title: "Passwort erfolgreich zurückgesetzt",
//     greeting: "Hallo,",
//     message:
//       "Das Passwort Ihres YouClockIn-Kontos wurde erfolgreich zurückgesetzt.",
//     securityTitle: "Sicherheitshinweis",
//     securityNotice:
//       "Wenn Sie diese Änderung vorgenommen haben, ist keine weitere Aktion erforderlich. Wenn Sie diese Passwortzurücksetzung nicht angefordert haben, kontaktieren Sie bitte sofort den Support.",
//     supportText: "Support kontaktieren",
//     regards: "Mit freundlichen Grüßen,<br />Das YouClockIn Team",
//     footer: `© ${currentYear} YouClockIn. Alle Rechte vorbehalten.`,
//   },
// };

// function getTemplate(locale: EmailLocale): PasswordResetSuccessTemplate {
//   return emailTemplates[locale] ?? emailTemplates["en"];
// }

// function buildPasswordResetSuccessHtml(locale: EmailLocale): string {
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

//                   <div style="margin:0 0 22px;padding:18px;border-radius:16px;background:#eef6ff;border:1px solid #d8e2ff;">
//                     <p style="margin:0;font-size:16px;line-height:1.7;color:#181c23;font-weight:700;">
//                       ${template.message}
//                     </p>
//                   </div>

//                   <div style="margin:20px 0;padding:16px;border-radius:14px;background:#fff7e8;border:1px solid #ffd89b;">
//                     <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#5b3a00;font-weight:900;">
//                       ${template.securityTitle}
//                     </p>
//                     <p style="margin:0;font-size:14px;line-height:1.7;color:#5b3a00;">
//                       ${template.securityNotice}
//                     </p>
//                   </div>

//                   <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#414754;">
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

// export const sendPasswordResetSuccessEmail = async (
//   email: string,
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
//       from: "YouClockIn <reset-password@youclockin.com>",
//       to: email,
//       subject: template.subject,
//       html: buildPasswordResetSuccessHtml(locale),
//     });
//   } catch (error) {
//     console.error("Error sending password reset success email:", error);
//   }
// };

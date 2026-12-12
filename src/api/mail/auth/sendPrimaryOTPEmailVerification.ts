// import { Locale } from "../../private/components/notifications/getProcessor/shift-attendance.generator";
// import { getResend } from "../email.service";

// export const sendPrimaryOTPEmailVerification = async (
//   email: string,
//   token: string,
//   locale: Locale = "en",
// ): Promise<void> => {
//   try {
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }
//     const domain = process.env["DOMAIN"];

//     // Define email templates for different locales
//     const emailTemplates = {
//       en: {
//         subject: "Verify your Primary Email - OTP",
//         greeting: "Hello,",
//         otpMessage:
//           "Your one-time password (OTP) for verifying your primary email is:",
//         instructions:
//           "Please enter this code on the verification page to confirm your email address.",
//         securityNotice:
//           "If you did not request this change, please ignore this email.",
//         regards: "Best regards,<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. All rights reserved.`,
//         verifyYourEmail: "Verify Your Primary Email",
//       },
//       ar: {
//         subject: "تحقق من بريدك الإلكتروني الأساسي - OTP",
//         greeting: "مرحباً،",
//         otpMessage:
//           "كلمة المرور لمرة واحدة (OTP) للتحقق من بريدك الإلكتروني الأساسي هي:",
//         instructions:
//           "يرجى إدخال هذا الرمز في صفحة التحقق لتأكيد عنوان بريدك الإلكتروني.",
//         securityNotice:
//           "إذا لم تطلب هذا التغيير، يرجى تجاهل هذا البريد الإلكتروني.",
//         regards: "أطيب التحيات،<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. جميع الحقوق محفوظة.`,
//         verifyYourEmail: "تحقق من بريدك الإلكتروني الأساسي",
//       },
//       fr: {
//         subject: "Vérifiez votre e-mail principal - OTP",
//         greeting: "Bonjour,",
//         otpMessage:
//           "Votre mot de passe à usage unique (OTP) pour vérifier votre e-mail principal est :",
//         instructions:
//           "Veuillez entrer ce code sur la page de vérification pour confirmer votre adresse e-mail.",
//         securityNotice:
//           "Si vous n'avez pas demandé cette modification, veuillez ignorer cet e-mail.",
//         regards: "Cordialement,<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. Tous droits réservés.`,
//         verifyYourEmail: "Vérifiez votre e-mail principal",
//       },
//       de: {
//         subject: "Bestätigen Sie Ihre primäre E-Mail - OTP",
//         greeting: "Hallo,",
//         otpMessage:
//           "Ihr Einmalkennwort (OTP) zur Bestätigung Ihrer primären E-Mail-Adresse lautet:",
//         instructions:
//           "Bitte geben Sie diesen Code auf der Bestätigungsseite ein, um Ihre E-Mail-Adresse zu bestätigen.",
//         securityNotice:
//           "Wenn Sie diese Änderung nicht angefordert haben, ignorieren Sie bitte diese E-Mail.",
//         regards: "Mit freundlichen Grüßen,<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. Alle Rechte vorbehalten.`,
//         verifyYourEmail: "Bestätigen Sie Ihre primäre E-Mail",
//       },
//       tr: {
//         subject: "Birincil E-postanızı Doğrulayın - OTP",
//         greeting: "Merhaba,",
//         otpMessage:
//           "Birincil e-postanızı doğrulamak için tek kullanımlık şifreniz (OTP):",
//         instructions:
//           "Lütfen e-posta adresinizi onaylamak için bu kodu doğrulama sayfasına girin.",
//         securityNotice:
//           "Bu değişikliği siz talep etmediyseniz, lütfen bu e-postayı görmezden gelin.",
//         regards: "Saygılarımızla,<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. Tüm hakları saklıdır.`,
//         verifyYourEmail: "Birincil E-postanızı Doğrulayın",
//       },
//       es: {
//         subject: "Verifique su correo electrónico principal - OTP",
//         greeting: "Hola,",
//         otpMessage:
//           "Su contraseña de un solo uso (OTP) para verificar su correo electrónico principal es:",
//         instructions:
//           "Por favor, introduzca este código en la página de verificación para confirmar su dirección de correo electrónico.",
//         securityNotice:
//           "Si no solicitó este cambio, por favor ignore este correo electrónico.",
//         regards: "Atentamente,<br />",
//         copyright: `&copy; ${new Date().getFullYear()} YouClockin. Todos los derechos reservados.`,
//         verifyYourEmail: "Verifique su correo electrónico principal",
//       },
//     };

//     const template = emailTemplates[locale] || emailTemplates.en;
//     const isRTL = locale === "ar";
//     const direction = isRTL ? "rtl" : "ltr";
//     const textAlign = isRTL ? "right" : "left";

//     await resend.emails.send({
//       from: "verify-otp@youclockin.com",
//       to: email,
//       subject: template.subject,
//       html: `
//         <div style="font-family: Arial, sans-serif; color: #000000; max-width: 600px; margin: 0 auto; direction: ${direction};">
//           <div style="background-color: rgb(34, 0, 112); padding: 20px; text-align: center; color: #ffffff;">
//             <h1 style="margin: 0;">${template.verifyYourEmail}</h1>
//           </div>
//           <div style="padding: 20px;">
//             <p>${template.greeting}</p>
//             <p>${template.otpMessage}</p>
//             <div style="text-align: center; margin: 20px 0;">
//               <div
//                 style="
//                   background-color: #e8ddff;
//                   color: rgb(34, 0, 112);
//                   padding: 15px 20px;
//                   border-radius: 5px;
//                   display: inline-block;
//                   font-size: 24px;
//                   font-weight: bold;
//                   font-family: monospace;
//                 "
//               >
//                 ${token}
//               </div>
//             </div>
//             <p>${template.instructions}</p>
//             <p style="color: #666; font-size: 14px;">
//               ${template.securityNotice}
//             </p>
//             <p>${template.regards}</p>
//           </div>
//           <div style="background-color: #e8ddff; padding: 10px; text-align: center; font-size: 12px;">
//             <p style="margin: 0;">
//               ${template.copyright}
//             </p>
//           </div>
//         </div>
//       `,
//     });
//   } catch (error) {
//     console.error(`Failed to send primary OTP email to ${email}:`, error);
//     throw error;
//   }
// };

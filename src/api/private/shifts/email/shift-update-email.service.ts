// import { ShiftUpdateEmailData } from "./types/email.types";
// import { getEmailTemplate } from "./services/email-templates.service";
// import { Locale } from "../../branch/Manager/payScheduleLocalization";
// import { getResend } from "../../../mail/email.service";

// export const sendShiftUpdateEmails = async (
//   employeeEmails: string[],
//   shiftName: string,
//   branchName: string,
//   locale: Locale = "en",
// ): Promise<void> => {
//   if (!employeeEmails || employeeEmails.length === 0) {
//     return;
//   }

//   const emailData: ShiftUpdateEmailData = {
//     shiftName,
//     branchName,
//     frontendUrl: process.env["FRONTEND_URL"] || "https://app.youclockin.com",
//   };

//   const { subject, html } = getEmailTemplate(locale, emailData);

//   // Send emails in parallel with error handling for individual failures
//   const emailPromises = employeeEmails.map(async (email) => {
//     try {
//       const resend = getResend();
//       if (!resend) {
//         console.log("Email not sent - RESEND_API_KEY not configured");
//         return;
//       }
//       await resend.emails.send({
//         from: "YouClockIn <notifications@youclockin.com>",
//         to: email,
//         subject: subject,
//         html: html,
//       });
//       return { success: true, email };
//     } catch (error) {
//       console.error(`❌ Failed to send shift update email to: ${email}`, error);
//       return { success: false, email, error };
//     }
//   });

//   const results = await Promise.all(emailPromises);
// };

// // Optional: Send personalized emails to each employee
// export const sendPersonalizedShiftUpdateEmails = async (
//   employees: Array<{ email: string; firstName: string; locale: Locale }>,
//   shiftName: string,
//   branchName: string,
// ): Promise<void> => {
//   if (!employees || employees.length === 0) {
//     return;
//   }

//   const emailPromises = employees.map(async (employee) => {
//     try {
//       const emailData: ShiftUpdateEmailData = {
//         employeeName: employee.firstName,
//         shiftName,
//         branchName,
//         frontendUrl:
//           process.env["FRONTEND_URL"] || "https://app.youclockin.com",
//       };

//       const { subject, html } = getEmailTemplate(employee.locale, emailData);
//       const resend = getResend();
//       if (!resend) {
//         console.log("Email not sent - RESEND_API_KEY not configured");
//         return;
//       }
//       await resend.emails.send({
//         from: "YouClockIn <notifications@youclockin.com>",
//         to: employee.email,
//         subject: subject,
//         html: html,
//       });
//       return { success: true, email: employee.email };
//     } catch (error) {
//       console.error(
//         `❌ Failed to send personalized email to: ${employee.email}`,
//         error,
//       );
//       return { success: false, email: employee.email, error };
//     }
//   });
// };

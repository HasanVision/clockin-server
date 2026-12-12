// import { getResend } from "./email.service";

// export const sendWelcomeEmail = async (
//   email: string,
//   firstName: string,
// ): Promise<{ success: boolean; error?: string }> => {
//   const resend = getResend();

//   if (!resend) {
//     console.log(
//       `📧 Welcome email would be sent to ${email} (Resend not configured)`,
//     );
//     return { success: false, error: "Resend not configured" };
//   }

//   try {
//     await resend.emails.send({
//       from: "welcome@youclockin.com",
//       to: email,
//       subject: "Welcome to YouClockIn!",
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <h2>Welcome to YouClockIn, ${firstName}! 👋</h2>
//           <p>Thank you for registering at YouClockIn! We're excited to have you on board.</p>
//           <p>Best regards,<br>YouClockIn Team</p>
//         </div>
//       `,
//     });
//     console.log(`✅ Welcome email sent to ${email}`);
//     return { success: true };
//   } catch (error) {
//     console.error(`❌ Error sending welcome email to ${email}:`, error);
//     return {
//       success: false,
//       error: error instanceof Error ? error.message : "Unknown error",
//     };
//   }
// };
// // export const sendIPAlertEmail = async (email: string, ipInfo: any) => {
// //   const emailContent = `
// //     <p>We detected a login from a new location:</p>
// //     <ul>
// //       <li><strong>IP Address:</strong> ${ipInfo.ip}</li>
// //       <li><strong>Location:</strong> ${ipInfo.city}, ${ipInfo.region}, ${ipInfo.country_name}</li>
// //       <li><strong>Organization:</strong> ${ipInfo.org || 'Unknown'}</li>
// //       <li><strong>Timezone:</strong> ${ipInfo.timezone}</li>
// //     </ul>
// //     <p>If this was you, no further action is needed. If not, please contact support immediately.</p>
// //   `;

// //   await resend.emails.send({
// //     from: "security@oxygen365.net",
// //     to: email,
// //     subject: 'New Login from Unfamiliar Location',
// //     html: emailContent,
// //   });
// // };

// // TODO: User Feedback: Improve the user interface to provide clear feedback during the verification process (e.g., loading spinners, success, and error messages).
// // TODO: 	Email Verification Link: Update the verification email to include a meaningful link to guide users.
// // TODO: Security Enhancements: Add security measures, such as token encryption or expiration checks, to ensure the verification process is secure.

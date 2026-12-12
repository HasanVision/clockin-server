// import { getResend } from "../../../mail/email.service";

// interface ShiftForceEndedEmailParams {
//   employeeEmail: string;
//   employeeName: string;
//   managerName: string;
//   companyName: string;
//   shiftDate: Date;
//   shiftEndTime: Date;
//   scheduledEndTime: Date | null;
//   endReason: string | null;
//   durationMinutes: number;
//   branchName: string;
//   employeeTimezone: string; // Added timezone parameter
// }

// export const sendShiftForceEndedEmail = async (
//   params: ShiftForceEndedEmailParams,
// ): Promise<void> => {
//   const {
//     employeeEmail,
//     employeeName,
//     managerName,
//     companyName,
//     shiftDate,
//     shiftEndTime,
//     scheduledEndTime,
//     endReason,
//     durationMinutes,
//     branchName,
//     employeeTimezone,
//   } = params;

//   const formatDate = (date: Date, timezone: string) => {
//     return new Intl.DateTimeFormat("en-US", {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       timeZone: timezone,
//     }).format(date);
//   };

//   const formatTime = (date: Date, timezone: string) => {
//     return new Intl.DateTimeFormat("en-US", {
//       hour: "numeric",
//       minute: "numeric",
//       hour12: true,
//       timeZone: timezone,
//     }).format(date);
//   };

//   const formatDateTime = (date: Date, timezone: string) => {
//     return new Intl.DateTimeFormat("en-US", {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "numeric",
//       minute: "numeric",
//       hour12: true,
//       timeZone: timezone,
//     }).format(date);
//   };

//   const formatDuration = (minutes: number) => {
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     if (hours === 0) return `${mins} minute${mins > 1 ? "s" : ""}`;
//     if (mins === 0) return `${hours} hour${hours > 1 ? "s" : ""}`;
//     return `${hours}h ${mins}m`;
//   };

//   const shiftDateFormatted = formatDate(shiftDate, employeeTimezone);
//   const shiftStartTime = formatTime(shiftDate, employeeTimezone);
//   const shiftEndTimeFormatted = formatTime(shiftEndTime, employeeTimezone);

//   try {
//     const resend = getResend();
//     if (!resend) {
//       console.log("Email not sent - RESEND_API_KEY not configured");
//       return;
//     }
//     await resend.emails.send({
//       from: "YouClockIn <notifications@youclockin.com>",
//       to: employeeEmail,
//       subject: `Shift ended by manager - ${shiftDateFormatted}`,
//       html: `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Shift Ended by Manager</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }
        
//         body {
//             font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
//             line-height: 1.5;
//             background-color: #f8fafc;
//             color: #1e293b;
//         }
        
//         .container {
//             max-width: 560px;
//             margin: 40px auto;
//             background: #ffffff;
//             border-radius: 12px;
//             overflow: hidden;
//             box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
//             border: 1px solid #e2e8f0;
//         }
        
//         .header {
//             padding: 28px 32px;
//             border-bottom: 1px solid #e2e8f0;
//             background: #ffffff;
//         }
        
//         .logo {
//             font-size: 20px;
//             font-weight: 600;
//             color: #7c3aed;
//         }
        
//         .content {
//             padding: 32px;
//         }
        
//         .greeting {
//             font-size: 16px;
//             font-weight: 500;
//             margin-bottom: 20px;
//             color: #1e293b;
//         }
        
//         .notice-card {
//             background: #f8fafc;
//             border-radius: 8px;
//             padding: 16px 20px;
//             margin: 20px 0 24px 0;
//             border-left: 3px solid #7c3aed;
//         }
        
//         .notice-text {
//             font-size: 14px;
//             color: #334155;
//         }
        
//         .section {
//             margin: 24px 0;
//         }
        
//         .section-title {
//             font-size: 12px;
//             font-weight: 600;
//             color: #64748b;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             margin-bottom: 12px;
//         }
        
//         .details-card {
//             background: #f8fafc;
//             border-radius: 8px;
//             padding: 4px 0;
//         }
        
//         .detail-row {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             padding: 12px 16px;
//             border-bottom: 1px solid #e2e8f0;
//         }
        
//         .detail-row:last-child {
//             border-bottom: none;
//         }
        
//         .detail-label {
//             font-size: 13px;
//             color: #64748b;
//         }
        
//         .detail-value {
//             font-size: 14px;
//             font-weight: 500;
//             color: #1e293b;
//         }
        
//         .reason-card {
//             background: #fef2f2;
//             border-radius: 8px;
//             padding: 16px;
//             margin: 16px 0;
//         }
        
//         .reason-label {
//             font-size: 11px;
//             font-weight: 600;
//             color: #dc2626;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             margin-bottom: 8px;
//         }
        
//         .reason-text {
//             font-size: 14px;
//             color: #7f1d1d;
//             font-style: italic;
//         }
        
//         .reason-text.empty {
//             color: #9ca3af;
//             font-style: italic;
//         }
        
//         .info-card {
//             background: #eff6ff;
//             border-radius: 8px;
//             padding: 16px;
//             margin: 20px 0;
//         }
        
//         .info-text {
//             font-size: 13px;
//             color: #1e40af;
//             line-height: 1.5;
//         }
        
//         .footer {
//             padding: 20px 32px;
//             border-top: 1px solid #e2e8f0;
//             background: #f8fafc;
//             text-align: center;
//         }
        
//         .footer-text {
//             font-size: 11px;
//             color: #94a3b8;
//         }
        
//         @media (max-width: 600px) {
//             .container {
//                 margin: 20px;
//                 border-radius: 8px;
//             }
            
//             .header, .content, .footer {
//                 padding: 24px;
//             }
            
//             .detail-row {
//                 flex-direction: column;
//                 align-items: flex-start;
//                 gap: 6px;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             <div class="logo">YouClockIn</div>
//         </div>
        
//         <div class="content">
//             <div class="greeting">Hi ${employeeName},</div>
            
//             <div class="notice-card">
//                 <div class="notice-text">
//                     Your shift at <strong>${branchName}</strong> was manually ended by <strong>${managerName}</strong>.
//                 </div>
//             </div>
            
//             <div class="section">
//                 <div class="section-title">Shift Details</div>
//                 <div class="details-card">
//                     <div class="detail-row">
//                         <span class="detail-label">Date</span>
//                         <span class="detail-value">${shiftDateFormatted}</span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">Start Time</span>
//                         <span class="detail-value">${shiftStartTime}</span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">End Time</span>
//                         <span class="detail-value">${shiftEndTimeFormatted}</span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">Duration</span>
//                         <span class="detail-value">${formatDuration(
//                           durationMinutes,
//                         )}</span>
//                     </div>
//                 </div>
//             </div>
            
//             ${
//               endReason && endReason !== "No reason was provided"
//                 ? `
//             <div class="section">
//                 <div class="section-title">Reason</div>
//                 <div class="reason-card">
//                     <div class="reason-label">Manager's note</div>
//                     <div class="reason-text">"${endReason}"</div>
//                 </div>
//             </div>
//             `
//                 : ""
//             }
            
//             <div class="info-card">
//                 <div class="info-text">
//                     ⏰ Times shown in your local timezone (${employeeTimezone})
//                 </div>
//             </div>
//         </div>
        
//         <div class="footer">
//             <div class="footer-text">
//                 YouClockIn · ${companyName}
//             </div>
//         </div>
//     </div>
// </body>
// </html>
//       `,
//     });
//   } catch (error) {
//     console.error(
//       `❌ Failed to send shift force end email to ${employeeEmail}:`,
//       error,
//     );
//     throw error;
//   }
// };

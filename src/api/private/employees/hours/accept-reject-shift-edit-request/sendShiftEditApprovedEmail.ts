// import { getResend } from '../../../../mail/email.service';
// import {
//   formatDateInTimezone,
//   formatTimeInTimezone,
//   getEmployeeAndBranchTimezones,
// } from '../../../../timezone/timezone-helper';

// const resend = getResend();

// interface BreakDispute {
//   breakName: string;
//   originalStart: Date | null;
//   originalEnd: Date | null;
//   approvedStart: Date | null;
//   approvedEnd: Date | null;
// }

// interface ShiftEditApprovedEmailParams {
//   employeeEmail: string;
//   employeeId: string;
//   branchId: string;
//   employeeName: string;
//   managerName: string;
//   companyName: string;
//   shiftDate: Date;
//   originalStartTime: Date;
//   originalEndTime: Date;
//   approvedStartTime?: Date | null;
//   approvedEndTime?: Date | null;
//   approvalNote: string | null;
//   branchName: string;
//   breakDisputes?: BreakDispute[];
// }

// export const sendShiftEditApprovedEmail = async (
//   params: ShiftEditApprovedEmailParams,
// ): Promise<void> => {
//   const {
//     employeeEmail,
//     employeeId,
//     branchId,
//     employeeName,
//     managerName,
//     companyName,
//     shiftDate,
//     originalStartTime,
//     originalEndTime,
//     approvedStartTime,
//     approvedEndTime,
//     approvalNote,
//     branchName,
//     breakDisputes = [],
//   } = params;

//   // Get timezones
//   const { employeeTimezone, branchTimezone } = await getEmployeeAndBranchTimezones(
//     employeeId,
//     branchId,
//   );
//   const displayTimezone = employeeTimezone;

//   // Format dates in employee's timezone
//   const shiftDateFormatted = formatDateInTimezone(shiftDate, displayTimezone);
//   const originalStartFormatted = formatTimeInTimezone(originalStartTime, displayTimezone);
//   const originalEndFormatted = formatTimeInTimezone(originalEndTime, displayTimezone);

//   const formatDuration = (start: Date, end: Date) => {
//     const minutes = Math.round((end.getTime() - start.getTime()) / (1000 * 60));
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     if (hours === 0) return `${mins} minute${mins > 1 ? 's' : ''}`;
//     if (mins === 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
//     return `${hours}h ${mins}m`;
//   };

//   const originalDuration = formatDuration(originalStartTime, originalEndTime);

//   const hasShiftChanges = approvedStartTime && approvedEndTime;
//   const approvedStartFormatted = hasShiftChanges
//     ? formatTimeInTimezone(approvedStartTime, displayTimezone)
//     : null;
//   const approvedEndFormatted = hasShiftChanges
//     ? formatTimeInTimezone(approvedEndTime, displayTimezone)
//     : null;
//   const approvedDuration = hasShiftChanges
//     ? formatDuration(approvedStartTime, approvedEndTime)
//     : null;

//   const hasBreakChanges = breakDisputes.length > 0;

//   const formattedBreakDisputes = breakDisputes.map((dispute) => ({
//     ...dispute,
//     originalStartFormatted: dispute.originalStart
//       ? formatTimeInTimezone(dispute.originalStart, displayTimezone)
//       : null,
//     originalEndFormatted: dispute.originalEnd
//       ? formatTimeInTimezone(dispute.originalEnd, displayTimezone)
//       : null,
//     approvedStartFormatted: dispute.approvedStart
//       ? formatTimeInTimezone(dispute.approvedStart, displayTimezone)
//       : null,
//     approvedEndFormatted: dispute.approvedEnd
//       ? formatTimeInTimezone(dispute.approvedEnd, displayTimezone)
//       : null,
//     originalDurationFormatted:
//       dispute.originalStart && dispute.originalEnd
//         ? formatDuration(dispute.originalStart, dispute.originalEnd)
//         : null,
//     approvedDurationFormatted:
//       dispute.approvedStart && dispute.approvedEnd
//         ? formatDuration(dispute.approvedStart, dispute.approvedEnd)
//         : null,
//   }));

//   const timezoneNote =
//     employeeTimezone === branchTimezone
//       ? `All times shown in ${displayTimezone} (your local timezone)`
//       : `All times shown in ${displayTimezone} (your preferred timezone). Branch timezone: ${branchTimezone}`;

//   try {
//     if (!resend) {
//       console.log('Email not sent - RESEND_API_KEY not configured');
//       return;
//     }
//     await resend.emails.send({
//       from: 'YouClockIn <notifications@youclockin.com>',
//       to: employeeEmail,
//       subject: `✅ Shift edit request approved - ${shiftDateFormatted}`,
//       html: `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Shift Edit Request Approved</title>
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
//             color: #10b981;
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
//             background: #ecfdf5;
//             border-radius: 8px;
//             padding: 16px 20px;
//             margin: 20px 0 24px 0;
//             border-left: 3px solid #10b981;
//         }
        
//         .notice-text {
//             font-size: 14px;
//             color: #065f46;
//             margin-bottom: 8px;
//         }
        
//         .timezone-note {
//             font-size: 11px;
//             color: #64748b;
//             margin-top: 8px;
//             padding-top: 8px;
//             border-top: 1px solid #d1fae5;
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
//             overflow: hidden;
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
//             font-family: monospace;
//         }
        
//         .timezone-badge {
//             display: inline-block;
//             font-size: 10px;
//             background: #e2e8f0;
//             color: #475569;
//             padding: 2px 6px;
//             border-radius: 4px;
//             margin-left: 8px;
//             font-family: monospace;
//         }
        
//         .comparison-card {
//             background: #f8fafc;
//             border-radius: 8px;
//             overflow: hidden;
//             margin: 16px 0;
//         }
        
//         .comparison-header {
//             display: flex;
//             padding: 10px 16px;
//             background: #f1f5f9;
//             font-size: 12px;
//             font-weight: 600;
//             color: #64748b;
//         }
        
//         .comparison-header div:first-child {
//             flex: 1;
//         }
        
//         .comparison-header div:last-child {
//             flex: 1;
//             text-align: right;
//         }
        
//         .comparison-row {
//             display: flex;
//             padding: 12px 16px;
//             border-bottom: 1px solid #e2e8f0;
//         }
        
//         .comparison-row:last-child {
//             border-bottom: none;
//         }
        
//         .comparison-label {
//             flex: 1;
//             font-size: 13px;
//             color: #64748b;
//         }
        
//         .comparison-original {
//             flex: 1;
//             text-align: right;
//             font-size: 13px;
//             color: #64748b;
//             text-decoration: line-through;
//         }
        
//         .comparison-approved {
//             flex: 1;
//             text-align: right;
//             font-size: 14px;
//             font-weight: 500;
//             color: #10b981;
//         }
        
//         .break-card {
//             background: #f8fafc;
//             border-radius: 8px;
//             padding: 16px;
//             margin: 12px 0;
//             border: 1px solid #e2e8f0;
//         }
        
//         .break-title {
//             font-size: 13px;
//             font-weight: 600;
//             color: #1e293b;
//             margin-bottom: 12px;
//             padding-bottom: 8px;
//             border-bottom: 1px solid #e2e8f0;
//         }
        
//         .break-detail {
//             display: flex;
//             justify-content: space-between;
//             padding: 6px 0;
//             font-size: 12px;
//         }
        
//         .break-label {
//             color: #64748b;
//         }
        
//         .break-original {
//             color: #64748b;
//             text-decoration: line-through;
//         }
        
//         .break-approved {
//             color: #10b981;
//             font-weight: 500;
//         }
        
//         .note-card {
//             background: #fef3c7;
//             border-radius: 8px;
//             padding: 16px;
//             margin: 20px 0;
//         }
        
//         .note-label {
//             font-size: 11px;
//             font-weight: 600;
//             color: #d97706;
//             text-transform: uppercase;
//             letter-spacing: 0.5px;
//             margin-bottom: 8px;
//         }
        
//         .note-text {
//             font-size: 14px;
//             color: #78350f;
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
            
//             .detail-row, .comparison-row, .break-detail {
//                 flex-direction: column;
//                 align-items: flex-start;
//                 gap: 6px;
//             }
            
//             .comparison-header {
//                 display: none;
//             }
            
//             .comparison-original, .comparison-approved {
//                 text-align: left;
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
//                     ✅ Your shift edit request for <strong>${shiftDateFormatted}</strong> at <strong>${branchName}</strong> has been <strong>approved</strong> by manager <strong>${managerName}</strong>.
//                 </div>
//                 <div class="timezone-note">
//                     ${timezoneNote}
//                 </div>
//             </div>
            
//             <div class="section">
//                 <div class="section-title">Original Shift Details</div>
//                 <div class="details-card">
//                     <div class="detail-row">
//                         <span class="detail-label">Date</span>
//                         <span class="detail-value">${shiftDateFormatted}</span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">Start Time</span>
//                         <span class="detail-value">${originalStartFormatted} <span class="timezone-badge">${displayTimezone}</span></span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">End Time</span>
//                         <span class="detail-value">${originalEndFormatted} <span class="timezone-badge">${displayTimezone}</span></span>
//                     </div>
//                     <div class="detail-row">
//                         <span class="detail-label">Duration</span>
//                         <span class="detail-value">${originalDuration}</span>
//                     </div>
//                 </div>
//             </div>
            
//             ${
//               hasShiftChanges
//                 ? `
//             <div class="section">
//                 <div class="section-title">Approved Changes</div>
//                 <div class="comparison-card">
//                     <div class="comparison-header">
//                         <div></div>
//                         <div>Original</div>
//                         <div>Approved</div>
//                     </div>
//                     <div class="comparison-row">
//                         <div class="comparison-label">Start Time</div>
//                         <div class="comparison-original">${originalStartFormatted}</div>
//                         <div class="comparison-approved">${approvedStartFormatted}</div>
//                     </div>
//                     <div class="comparison-row">
//                         <div class="comparison-label">End Time</div>
//                         <div class="comparison-original">${originalEndFormatted}</div>
//                         <div class="comparison-approved">${approvedEndFormatted}</div>
//                     </div>
//                     <div class="comparison-row">
//                         <div class="comparison-label">Duration</div>
//                         <div class="comparison-original">${originalDuration}</div>
//                         <div class="comparison-approved">${approvedDuration}</div>
//                     </div>
//                 </div>
//             </div>
//             `
//                 : ''
//             }
            
//             ${
//               hasBreakChanges
//                 ? `
//             <div class="section">
//                 <div class="section-title">Approved Break Changes</div>
//                 ${formattedBreakDisputes
//                   .map(
//                     (breakDispute) => `
//                 <div class="break-card">
//                     <div class="break-title">${breakDispute.breakName}</div>
//                     ${
//                       breakDispute.originalStartFormatted && breakDispute.originalEndFormatted
//                         ? `
//                     <div class="break-detail">
//                         <span class="break-label">Original:</span>
//                         <span class="break-original">${breakDispute.originalStartFormatted} - ${breakDispute.originalEndFormatted} (${breakDispute.originalDurationFormatted})</span>
//                     </div>
//                     `
//                         : ''
//                     }
//                     ${
//                       breakDispute.approvedStartFormatted && breakDispute.approvedEndFormatted
//                         ? `
//                     <div class="break-detail">
//                         <span class="break-label">Approved:</span>
//                         <span class="break-approved">${breakDispute.approvedStartFormatted} - ${breakDispute.approvedEndFormatted} (${breakDispute.approvedDurationFormatted})</span>
//                     </div>
//                     `
//                         : ''
//                     }
//                 </div>
//                 `,
//                   )
//                   .join('')}
//             </div>
//             `
//                 : ''
//             }
            
//             ${
//               approvalNote
//                 ? `
//             <div class="note-card">
//                 <div class="note-label">Manager's note</div>
//                 <div class="note-text">"${approvalNote}"</div>
//             </div>
//             `
//                 : ''
//             }
            
//             <div class="info-card">
//                 <div class="info-text">
//                     Your shift has been updated in the system. These changes will be reflected in your timesheet and future paychecks.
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
//     console.error(`❌ Failed to send shift edit approved email to ${employeeEmail}:`, error);
//     throw error;
//   }
// };

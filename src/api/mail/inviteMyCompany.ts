// import { getResend } from "./email.service";

// export const sendInviteMyCompany = async (
//   email: string,
//   companyName: string,
//   employeeName: string,
// ): Promise<void> => {
//   const resend = getResend();
//   if (!resend) {
//     console.log("Email not sent - RESEND_API_KEY not configured");
//     return;
//   }

//   try {
//     await resend.emails.send({
//       from: "YouClockIn Team <invitations@youclockin.com>",
//       to: email,
//       subject: `${employeeName} has joined YouClockIn - Welcome to Modern Workforce Management`,
//       html: `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Welcome to YouClockIn</title>
//     <style>
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }
        
//         body {
//             font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//             line-height: 1.6;
//             color: #333333;
//             background-color: #f8fafc;
//         }
        
//         .container {
//             max-width: 600px;
//             margin: 0 auto;
//             background: #ffffff;
//             border-radius: 16px;
//             overflow: hidden;
//             box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
//         }
        
//         .header {
//             background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//             padding: 40px 30px;
//             text-align: center;
//             color: #ffffff;
//         }
        
//         .logo {
//             font-size: 28px;
//             font-weight: 700;
//             margin-bottom: 10px;
//             letter-spacing: -0.5px;
//         }
        
//         .logo-subtitle {
//             font-size: 16px;
//             font-weight: 400;
//             opacity: 0.9;
//         }
        
//         .content {
//             padding: 40px 30px;
//         }
        
//         .greeting {
//             font-size: 24px;
//             font-weight: 600;
//             color: #1f2937;
//             margin-bottom: 20px;
//         }
        
//         .highlight {
//             color: #7c3aed;
//             font-weight: 600;
//         }
        
//         .message {
//             font-size: 16px;
//             color: #6b7280;
//             margin-bottom: 30px;
//             line-height: 1.7;
//         }
        
//         .employee-card {
//             background: #f8fafc;
//             border-radius: 12px;
//             padding: 20px;
//             margin: 25px 0;
//             border-left: 4px solid #7c3aed;
//         }
        
//         .employee-name {
//             font-size: 18px;
//             font-weight: 600;
//             color: #1f2937;
//             margin-bottom: 5px;
//         }
        
//         .company-name {
//             font-size: 16px;
//             color: #6b7280;
//         }
        
//         .features {
//             display: grid;
//             grid-template-columns: 1fr 1fr;
//             gap: 15px;
//             margin: 30px 0;
//         }
        
//         .feature {
//             text-align: center;
//             padding: 15px;
//             background: #f8fafc;
//             border-radius: 8px;
//             border: 1px solid #e5e7eb;
//         }
        
//         .feature-icon {
//             font-size: 24px;
//             margin-bottom: 8px;
//         }
        
//         .feature-text {
//             font-size: 14px;
//             font-weight: 500;
//             color: #374151;
//         }
        
//         .cta-section {
//             text-align: center;
//             margin: 30px 0;
//         }
        
//         .cta-button {
//             display: inline-block;
//             background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%);
//             color: #ffffff;
//             padding: 14px 32px;
//             text-decoration: none;
//             border-radius: 8px;
//             font-weight: 600;
//             font-size: 16px;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
//         }
        
//         .cta-button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
//         }
        
//         .benefits {
//             background: #f0f9ff;
//             border-radius: 12px;
//             padding: 25px;
//             margin: 25px 0;
//         }
        
//         .benefits-title {
//             font-size: 18px;
//             font-weight: 600;
//             color: #0369a1;
//             margin-bottom: 15px;
//             text-align: center;
//         }
        
//         .benefits-list {
//             list-style: none;
//         }
        
//         .benefits-list li {
//             padding: 8px 0;
//             color: #475569;
//             position: relative;
//             padding-left: 25px;
//         }
        
//         .benefits-list li:before {
//             content: "✓";
//             position: absolute;
//             left: 0;
//             color: #7c3aed;
//             font-weight: bold;
//         }
        
//         .footer {
//             background: #1f2937;
//             color: #9ca3af;
//             padding: 30px;
//             text-align: center;
//             font-size: 14px;
//         }
        
//         .footer-links {
//             margin: 15px 0;
//         }
        
//         .footer-links a {
//             color: #d1d5db;
//             text-decoration: none;
//             margin: 0 10px;
//             transition: color 0.3s ease;
//         }
        
//         .footer-links a:hover {
//             color: #ffffff;
//         }
        
//         .social-links {
//             margin: 20px 0;
//         }
        
//         .social-links a {
//             display: inline-block;
//             margin: 0 8px;
//             color: #d1d5db;
//             text-decoration: none;
//             font-weight: 500;
//         }
        
//         @media (max-width: 600px) {
//             .container {
//                 margin: 10px;
//                 border-radius: 12px;
//             }
            
//             .header, .content {
//                 padding: 30px 20px;
//             }
            
//             .features {
//                 grid-template-columns: 1fr;
//             }
            
//             .greeting {
//                 font-size: 22px;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             <div class="logo">YouClockIn</div>
//             <div class="logo-subtitle">Modern Workforce Management</div>
//         </div>
        
//         <div class="content">
//             <h1 class="greeting">Great News! 🎉</h1>
            
//             <p class="message">
//                 We're excited to let you know that <span class="highlight">${employeeName}</span> 
//                 has joined YouClockIn and is now using our platform to streamline their workforce management.
//             </p>
            
//             <div class="employee-card">
//                 <div class="employee-name">${employeeName}</div>
//                 <div class="company-name">${companyName}</div>
//             </div>
            
//             <p class="message">
//                 They're now part of a growing community of businesses that use YouClockIn to simplify 
//                 scheduling, time tracking, and team management.
//             </p>
            
//             <div class="benefits">
//                 <div class="benefits-title">What YouClockIn Offers:</div>
//                 <ul class="benefits-list">
//                     <li>Smart Employee Scheduling</li>
//                     <li>Real-time Time Tracking</li>
//                     <li>Automated Payroll Processing</li>
//                     <li>Team Communication Tools</li>
//                     <li>Compliance Management</li>
//                     <li>Performance Analytics</li>
//                 </ul>
//             </div>
            
//             <div class="features">
//                 <div class="feature">
//                     <div class="feature-icon">⏰</div>
//                     <div class="feature-text">Time Tracking</div>
//                 </div>
//                 <div class="feature">
//                     <div class="feature-icon">📅</div>
//                     <div class="feature-text">Scheduling</div>
//                 </div>
//                 <div class="feature">
//                     <div class="feature-icon">💰</div>
//                     <div class="feature-text">Payroll Tools</div>
//                 </div>
//                 <div class="feature">
//                     <div class="feature-icon">📊</div>
//                     <div class="feature-text">Analytics</div>
//                 </div>
//             </div>
            
//             <div class="cta-section">
//                 <p class="message" style="margin-bottom: 20px;">
//                     Curious about how YouClockIn can help your business too?
//                 </p>
//                 <a href="https://youclockin.com" class="cta-button">
//                     Explore YouClockIn Features
//                 </a>
//             </div>
//         </div>
        
//         <div class="footer">
//             <div class="social-links">
//                 <a href="https://twitter.com/youclockin">Twitter</a>
//                 <a href="https://linkedin.com/company/youclockin">LinkedIn</a>
//                 <a href="https://facebook.com/youclockin">Facebook</a>
//             </div>
            
//             <div class="footer-links">
//                 <a href="https://youclockin.com/privacy">Privacy Policy</a>
//                 <a href="https://youclockin.com/terms">Terms of Service</a>
//                 <a href="https://youclockin.com/contact">Contact Us</a>
//             </div>
            
//             <p>
//                 &copy; ${new Date().getFullYear()} YouClockIn, Inc. All rights reserved.<br>
//                 123 Business Ave, Suite 100, San Francisco, CA 94107
//             </p>
            
//             <p style="margin-top: 15px; font-size: 12px; color: #6b7280;">
//                 You're receiving this email because ${employeeName} from ${companyName} 
//                 joined YouClockIn. If this wasn't intended for you, please ignore this message.
//             </p>
//             <div style="font-family: Arial, sans-serif; font-size: 11px; color: #666666; line-height: 1.4; margin-top: 20px; padding-top: 15px; border-top: 1px solid #e0e0e0;">
//   <p style="margin: 0 0 10px 0;">
//     This message and any attachments are intended only for the recipient and may contain 
//     confidential or privileged information related to your YouClockIn account.<br>
//     If you are not the intended recipient, please delete this email and contact 
//     <a href="mailto:support@youclockin.com" style="color: #1976d2;">support@youclockin.com</a>. 
//     Unauthorized use or disclosure is prohibited.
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
//     console.error(`Failed to send invitation email to ${email}:`, error);
//     throw error;
//   }
// };

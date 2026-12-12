
// import { Resend } from "resend";

// let resendInstance: Resend | null = null;

// export const initializeResend = (): void => {
//   const apiKey = process.env["RESEND_API_KEY"];
//   if (apiKey && !resendInstance) {
//     try {
//       resendInstance = new Resend(apiKey);
//       console.log("✅ Resend initialized successfully");
//     } catch (error) {
//       console.error("❌ Failed to initialize Resend:", error);
//     }
//   }
// };

// export const getResend = (): Resend | null => {
//   if (!resendInstance) {
//     initializeResend();
//   }
//   return resendInstance;
// };

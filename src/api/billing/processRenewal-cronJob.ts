// // services/cron.service.ts
// import cron from 'node-cron';
// import { processSubscriptionRenewals } from './subscriptionRenewal.service';
// // import { HolidayCronJobs } from '../private/cron/holidayCron';

// const isDevelopment = process.env['NODE_ENV'] === 'development';
// const isProduction = process.env['NODE_ENV'] === 'production';
// const isStaging = process.env['NODE_ENV'] === 'staging';

// export function startAllCronJobs() {
//   console.log(
//     `🚀 Starting cron jobs in ${process.env['NODE_ENV']} environment...`
//   );

//   // 1. Subscription Renewals (All environments)
//   const renewalSchedule = isDevelopment
//     ? '*/5 * * * *' // Every 5 minutes in development
//     : '0 2 * * *'; // Daily at 2 AM in production/staging

//   cron.schedule(renewalSchedule, async () => {
//     console.log('🔄 Running subscription renewals...');
//     try {
//       await processSubscriptionRenewals();
//     } catch (error) {
//       console.error('❌ Subscription renewal failed:', error);
//     }
//   });


//   cron.schedule('0 0 * * *', async () => {
//     console.log('🔄 Running daily maintenance tasks...');
//     // Your other scheduled tasks
//   });

//   console.log('✅ All cron jobs started successfully');
//   console.log('📅 Active cron jobs:');
//   console.log('  - Subscription renewals:', renewalSchedule);
//   console.log('  - Daily maintenance: 0 0 * * *');

//   if (isProduction || isStaging) {
//     console.log('  - Holiday seeding: 0 3 1 11 * (Nov 1st)');
//     console.log('  - Backup seeding: 0 3 1 12 * (Dec 1st)');
//     console.log('  - Next year association: 0 2 15 12 * (Dec 15th)');
//     console.log('  - Current year association: 0 2 1 1 * (Jan 1st)');
//     console.log('  - Monthly health check: 0 0 1 * *');
//     console.log('  - Q4 readiness check: 0 0 * * 1 (Oct-Dec)');
//   }

//   if (isDevelopment) {
//     console.log('  - Holiday health checks: 0 9 * * *');
//     console.log('  - Weekly holiday tests: 0 10 * * 1');
//   }
// }

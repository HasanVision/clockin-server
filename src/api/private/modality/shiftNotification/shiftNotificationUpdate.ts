// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const updateShiftNotificationSettings: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const profileId = req.profileId;
//     const {
//       workRemindersEnabled,
//       shiftStartReminderEnabled,
//       shiftEndReminderEnabled,
//       breakStartReminderEnabled,
//       breakEndReminderEnabled,
//       vibrateEnabled,
//       soundEnabled,
//     } = req.body;

//     // Validate required fields
//     if (workRemindersEnabled === undefined) {
//       console.warn('[Shift Notifications] Missing workRemindersEnabled');
//       res.status(400).json({ message: 'workRemindersEnabled is required.' });
//       return;
//     }

//     // Check if settings exist for this profile
//     const existingSettings = await prisma.profileShiftNotificationSettings.findUnique({
//       where: { profileId },
//     });

//     let updatedSettings;

//     if (existingSettings) {
//       // Update existing settings
//       updatedSettings = await prisma.profileShiftNotificationSettings.update({
//         where: { profileId },
//         data: {
//           workRemindersEnabled: workRemindersEnabled ?? existingSettings.workRemindersEnabled,
//           shiftStartReminderEnabled:
//             shiftStartReminderEnabled ?? existingSettings.shiftStartReminderEnabled,
//           shiftEndReminderEnabled:
//             shiftEndReminderEnabled ?? existingSettings.shiftEndReminderEnabled,
//           breakStartReminderEnabled:
//             breakStartReminderEnabled ?? existingSettings.breakStartReminderEnabled,
//           breakEndReminderEnabled:
//             breakEndReminderEnabled ?? existingSettings.breakEndReminderEnabled,
//           vibrateEnabled: vibrateEnabled ?? existingSettings.vibrateEnabled,
//           soundEnabled: soundEnabled ?? existingSettings.soundEnabled,
//           updatedAt: new Date(),
//         },
//       });
//     } else {
//       // Create new settings
//       updatedSettings = await prisma.profileShiftNotificationSettings.create({
//         data: {
//           profileId,
//           workRemindersEnabled: workRemindersEnabled ?? true,
//           shiftStartReminderEnabled: shiftStartReminderEnabled ?? true,
//           shiftEndReminderEnabled: shiftEndReminderEnabled ?? true,
//           breakStartReminderEnabled: breakStartReminderEnabled ?? true,
//           breakEndReminderEnabled: breakEndReminderEnabled ?? true,
//           vibrateEnabled: vibrateEnabled ?? true,
//           soundEnabled: soundEnabled ?? true,
//         },
//       });
//     }

//     res.status(200).json({
//       message: '✅ Shift notification settings updated successfully.',
//       data: updatedSettings,
//     });
//   } catch (error) {
//     console.error('[Shift Notifications] Error during update:', error);
//     res.status(500).json({ message: 'Failed to update shift notification settings.' });
//   }
// };

// // Optional: Get shift notification settings
// export const getShiftNotificationSettings: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const profileId = req.profileId;
//     const prisma = await getPrisma();
//     const settings = await prisma.profileShiftNotificationSettings.findUnique({
//       where: { profileId },
//     });

//     if (!settings) {
//       res.status(200).json({
//         message: 'Default settings returned',
//         data: {
//           workRemindersEnabled: true,
//           shiftStartReminderEnabled: true,
//           shiftEndReminderEnabled: true,
//           breakStartReminderEnabled: true,
//           breakEndReminderEnabled: true,
//           missedClockOutReminderEnabled: true,
//           vibrateEnabled: true,
//           soundEnabled: true,
//         },
//       });
//       return;
//     }

//     res.status(200).json({
//       message: 'Settings retrieved successfully',
//       data: settings,
//     });
//   } catch (error) {
//     console.error('[Shift Notifications] Error fetching settings:', error);
//     res.status(500).json({ message: 'Failed to fetch shift notification settings.' });
//   }
// };

// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const updateTheme: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = req.userId;
//     const { theme } = req.body;
//     const prisma = await getPrisma();

//     if (!theme) {
//       console.warn('[Theme Update] Missing theme in request body');
//       res.status(400).json({ message: 'Theme is required.' });
//       return;
//     }

//     const validThemes = ['light', 'dark', 'system'];
//     if (!validThemes.includes(theme)) {
//       console.warn('[Theme Update] Invalid theme:', theme);
//       res.status(400).json({ message: 'Invalid theme value.' });
//       return;
//     }

//     const updatedProfile = await prisma.user.update({
//       where: { id: userId },
//       data: { theme: theme.toUpperCase() },
//     });

//     res.status(200).json({
//       message: '✅ Theme updated successfully.',
//       data: updatedProfile,
//     });
//   } catch (error) {
//     console.error('[Theme Update] Error during update:', error);
//     res.status(500).json({ message: 'Failed to update theme.' });
//   }
// };

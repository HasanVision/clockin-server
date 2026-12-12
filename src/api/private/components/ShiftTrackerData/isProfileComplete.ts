// import { Request, Response } from 'express';

// const isProfileComplete = async (
//   req: Request,
//   res: Response
// ): Promise<void> => {
//   try {
//     const { selectedProfileId: profileId } = req.auth;

//     if (!profileId) {
//       res.status(400).json({ error: 'No profile selected' });
//       return;
//     }

//     res.status(200).json({
//       message: 'Shift ended successfully',
//     });
//   } catch (error) {
//     console.error('Error ending shift:', error);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default isProfileComplete;

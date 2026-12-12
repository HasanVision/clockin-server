// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../express-helpers';

// export const updateIndustrySelection: RequestHandler = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const prisma = await getPrisma();
//     const businessId = safeParam(req.params['businessId']);

//     const { industryId } = req.body;

//     if (!industryId) {
//       console.warn('[updateIndustrySelection] ❌ Industry ID is missing.');
//       res.status(400).json({ message: 'Industry ID is required.' });
//       return;
//     }

//     // ✅ Ensure the business exists
//     const business = await prisma.business.findUnique({
//       where: { id: businessId },
//     });

//     if (!business) {
//       console.warn(`[updateIndustrySelection] ❌ Business not found for profileId: ${userId}`);
//       res.status(404).json({ message: 'Business profile not found.' });
//       return;
//     }

//     // ✅ Ensure the industry exists
//     const industryExists = await prisma.industry.findUnique({
//       where: { id: industryId },
//     });

//     if (!industryExists) {
//       console.warn(`[updateIndustrySelection] ❌ Industry not found: ${industryId}`);
//       res.status(404).json({ message: 'Industry not found.' });
//       return;
//     }

//     // ✅ Update business with new industry
//     const updatedBusiness = await prisma.business.update({
//       where: { id: businessId },
//       data: { industryId }, // ✅ Directly updates the foreign key
//       include: { industry: true }, // ✅ Fetch industry details in response
//     });

//     res.status(200).json({
//       message: '✅ Industry updated successfully.',
//       industry: updatedBusiness.industry,
//     });
//   } catch (error) {
//     console.error('[updateIndustrySelection] ❌ Error updating industry:', error);
//     res.status(500).json({ message: 'Failed to update industry.' });
//   }
// };

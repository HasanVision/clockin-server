// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { normalizeToMidnight } from './util/dateNormalization';
// import { safeParam } from '../../../../express-helpers';

// export const updatePayDate: RequestHandler = async (req, res) => {
//   // const payDateId = req.params['payDateId'];
//   const payDateId = safeParam(req.params['payDateId']);
//   const prisma = await getPrisma();
//   const payload = req.body;

//   try {
//     // ================= VALIDATION =================
//     if (!payDateId) {
//       console.warn('[updatePayDate] ❌ Missing payDateId');
//       res.status(400).json({ error: 'Pay date ID is required' });
//       return;
//     }

//     const { startsOn, endsOn } = payload;

//     if (!endsOn) {
//       console.warn('[updatePayDate] ❌ Missing required fields', {
//         startsOn,
//         endsOn,
//       });
//       res.status(400).json({
//         error: 'endsOn is required',
//       });
//       return;
//     }

//     const existingPayDate = await prisma.payDate.findUnique({
//       where: { id: payDateId },
//     });

//     if (!existingPayDate) {
//       console.warn('[updatePayDate] ❌ Pay date not found', { payDateId });
//       res.status(404).json({ error: 'Pay date not found' });
//       return;
//     }

//     // ================= NORMALIZE DATES =================
//     const normalizedStartsOn = startsOn
//       ? normalizeToMidnight(new Date(startsOn))
//       : existingPayDate.startsOn;

//     const normalizedEndsOnDate = normalizeToMidnight(new Date(endsOn));

//     const updatedPayDate = await prisma.payDate.update({
//       where: { id: payDateId },
//       data: {
//         startsOn: normalizedStartsOn,
//         endsOn: normalizedEndsOnDate,
//         updatedAt: new Date(),
//       },
//     });

//     res.json({
//       success: true,
//       data: updatedPayDate,
//       message: 'Pay date updated successfully',
//     });
//   } catch (error) {
//     console.error('[updatePayDate] ❌ Error occurred', {
//       payDateId,
//       error,
//     });

//     res.status(500).json({
//       error: 'Failed to update pay date',
//       details: error instanceof Error ? error.message : String(error),
//     });
//   }
// };

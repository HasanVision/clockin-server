import type { RequestHandler, Request, Response } from 'express';
import { db } from '../../../../../prisma/db'; // ⚠️ adjust ../ depth to match actual location

export const getEmploymentStatuses: RequestHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    // ✅ Prisma 8: PascalCase model, callback .where() for the `not` operator,
    //    .select() with string args, .orderBy() callback, terminal .all()
    const employementStatuses = await db.orm.public.EmploymentStatus
      .where((s) => s.id.neq(1))
      .select('id', 'status', 'description')
      .orderBy((s) => s.id.asc())
      .all();

    const response = {
      message: 'employementStatuses fetched successfully.',
      data: employementStatuses,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error fetching employementStatuses:', error);

    res.status(500).json({
      message: 'Failed to fetch employementStatuses.',
      error: error instanceof Error ? error.message : 'Unknown error occurred.',
    });
  }
};
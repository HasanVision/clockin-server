import type { RequestHandler, Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import { db } from '../../../../prisma/db.js';
import { getBusinessNameByBranchId } from '../../utils/getBusinessId.js';
import { getBranchManagers } from '../../utils/manager.js';
import { notificationService } from '../../components/notifications/setup/notification-setup.js';
import crypto from 'crypto';

export const newEmployeeAcceptedInvitation: RequestHandler = async (
  req: Request,
  res: Response,
) => {
  const userId = req.userId;
  const timezone = req.timezone;
  const { token } = req.body;

  try {
    // ✅ Prisma 8: user.findUnique({ where: { id } }) → .first({ id })
    const userData = await db.orm.public.User
      .first({ id: userId });

    if (!userData || !userData.firstName) {
      console.warn('⚠️ [Step 1] User validation failed:', {
        userExists: !!userData,
        hasFirstName: userData?.firstName ? true : false,
        userId,
      });
      res.status(400).json({ message: 'User or user first name not found.' });
      return;
    }

    // ✅ Prisma 8: select must be chained before .first()
    //    Non-unique combo (token + status) → .where().first()
    const branch = await db.orm.public.EmployeeInvitationToken
      .where({ token, status: 'PENDING' })
      .select('branchId')
      .first();

    if (!branch?.branchId) {
      console.warn('⚠️ [Step 2] Invalid or already used token:', {
        token,
        found: !!branch,
        branchId: branch?.branchId,
      });
      res.status(400).json({ message: 'Branch not found for this token.' });
      return;
    }

    const businessName = (await getBusinessNameByBranchId(branch.branchId)) ?? 'N/A';

    // ✅ Prisma 8: no `data` wrapper, plus required id + updatedAt
    const newProfile = await db.orm.public.Profile.create({
      id: randomUUID(),
      updatedAt: new Date(),
      userId: userData.id,
      profileName: `${userData.firstName} - ${userData.lastName} - ${businessName}`,
      isEmployee: true,
      profileRole: 'EMPLOYEE',
    });

    await db.orm.public.ProfileShiftNotificationSettings.create({
      id: randomUUID(),
      updatedAt: new Date(),
      profileId: newProfile.id,
    });

    // ✅ Prisma 8: .where({...}).update({...})
    await db.orm.public.UserPreference
      .where({ userId })
      .update({
        selectedProfileId: newProfile.id,
      });

    const newEmployee = await db.orm.public.Employee.create({
      id: randomUUID(),
      updatedAt: new Date(),
      profileId: newProfile.id,
      branchId: branch.branchId,
    });

    const employmentStatus = await db.orm.public.EmployeeEmploymentStatus.create({
      id: randomUUID(),
      updatedAt: new Date(),
      employeeId: newEmployee.id,
      branchId: branch.branchId,
      employmentStatusId: 1,
      reason: 'Accepted the invitation, initial profile',
      isActive: true,
    });

    await db.orm.public.EmployeeInvitationToken
      .where({ token })
      .update({ status: 'ACCEPTED' });

    try {
      // ✅ Prisma 8: compound unique filter via .where({ token, recipientId })
      await db.orm.public.NotificationRecipient
        .where({
          token,
          recipientId: userId,
        })
        .update({
          readAt: new Date(),
        });
    } catch (notificationError) {
      console.warn('⚠️ [Step 10] Could not mark notification as read (may not exist):', {
        token,
        userId,
        error: notificationError instanceof Error ? notificationError.message : 'Unknown error',
      });
    }

    try {
      await notifyManagersAboutNewEmployee(branch.branchId, userData, businessName, newEmployee.id);
    } catch (notificationError) {
      console.error('❌ [Step 11] Failed to notify managers (non-critical, continuing):', {
        branchId: branch.branchId,
        employeeId: newEmployee.id,
        error: notificationError instanceof Error ? notificationError.message : 'Unknown error',
      });
    }

    res.status(201).json({
      success: true,
      message: '✅ New employment profile created successfully.',
      data: {
        profileId: newProfile.id,
        employeeId: newEmployee.id,
        branchId: branch.branchId,
      },
    });
  } catch (error) {
    console.error('❌ [newEmployeeAcceptedInvitation] Fatal error occurred:', {
      userId,
      token: token ? 'present' : 'missing',
      errorType: error instanceof Error ? error.constructor.name : typeof error,
      errorMessage: error instanceof Error ? error.message : 'Unknown error',
      errorStack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    });

    if (error && typeof error === 'object' && 'code' in error) {
      console.error('🔍 [Error Details] Prisma error code:', (error as any).code);
      console.error('🔍 [Error Details] Prisma error meta:', (error as any).meta);
    }

    res.status(500).json({
      message: 'Internal server error.',
      error:
        process.env['NODE_ENV'] === 'development'
          ? error instanceof Error
            ? error.message
            : 'Unknown error'
          : undefined,
    });
  }
};
export async function notifyManagersAboutNewEmployee(
  branchId: string,
  userData: any,
  businessName: string,
  employeeId: string,
): Promise<void> {
  try {
    const managers = await getBranchManagers(branchId);

    if (managers.length === 0) {
      return;
    }

    const employeeName = `${userData.firstName} ${userData.lastName}`;
    const token = crypto.randomUUID();
    await Promise.all(
      managers.map(async (manager) => {
        try {
          await notificationService.sendNotification(
            'EMPLOYEE_JOINED',
            {
              employeeName,
              employeeId,
              businessName,
              branchId,
              joinDate: new Date().toISOString(),
            },
            {
              senderUserId: userData.id,
              token: token,
            },
          );
        } catch (notificationError) {
          console.error(`❌ Failed to notify manager ${manager.id}:`, notificationError);
        }
      }),
    );
  } catch (error) {
    console.error('❌ Failed to send manager notifications:', error);
  }
}

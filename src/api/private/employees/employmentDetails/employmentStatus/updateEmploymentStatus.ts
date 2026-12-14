
import type { RequestHandler } from 'express';
import { getManagerId } from '../../../utils/manager';
import { sendEmploymentStatusUpdateEmail } from './employment-status-email';
import { safeParam } from '../../../../express-helpers';
import { db} from '../../../../../prisma/db'
import { randomUUID } from 'node:crypto';
// ─── Helper: Deactivate previous employment status ───────────────
async function deactivatePreviousStatus(employeeId: string) {
await db.orm.public.EmployeeEmploymentStatus
  .where({
    employeeId,
    isActive: true,
  })
  .updateAndCount({
    isActive: false,
    updatedAt: new Date(),
  });

}

async function deactivateEmploymentType(employeeId: string) {
await db.orm.public.EmployeeEmploymentType
  .where({
    employeeId,
    isActive: true,
  })
  .updateAndCount({
    isActive: false,
    updatedAt: new Date(),
    endBy: new Date(),
  });
}

// ─── Helper: Create new employment status entry ──────────────────────────
async function createEmploymentStatusEntry(
  employeeId: string,
  branchId: string,
  employmentStatusId: number,
  reason: string | null,
  changedBy: string,
) {
 const result = await db.orm.public.EmployeeEmploymentStatus.create({
  id: randomUUID(),          // ⚠️ required by Prisma 8 — remove if schema has @default(uuid())
  updatedAt: new Date(),     // ⚠️ required by Prisma 8 — remove if schema has @default(now())
  employeeId,
  employmentStatusId,
  branchId,
  updatedByManagerId: changedBy,
  reason: reason || null,
  isActive: true,
  createdAt: new Date(),
});

  return result;
}

// ─── Helper: Get employment status details ───────────────────────────────
async function getEmploymentStatusDetails(statusId: number) {
  const status = await db.orm.public.EmploymentStatus
  .first({ id: statusId });

return status;
}

// ─── Helper: Archive current pay data if status is not "Active" ──────────
async function archivePayDataIfNeeded(employeeId: string, statusId: number) {
 await db.orm.public.EmployeePayData
  .where({
    employeeId,
    status: 'CURRENT',
  })
  .updateAndCount({
    status: 'HISTORICAL',
    canceledOn: new Date(),
  });
}

// ─── Helper: Deactivate active shift structure ───────────────────────────
async function deactivateShiftStructure(employeeId: string, managerId: string) {
  const activeStructure = await db.orm.public.EmployeeShiftTemplate
  .where({
    employeeId,
    isActive: true,
  })
  .first();

  if (activeStructure) {
   await db.orm.public.EmployeeShiftTemplate
  .where({ id: activeStructure.id })
  .update({
    isActive: false,
    canceledOn: new Date(),
  });

await db.orm.public.EmployeeShiftTemplateHistory.create({
  id: randomUUID(),        // ⚠️ required by Prisma 8 — remove if schema has @default(uuid())
  updatedAt: new Date(),   // ⚠️ required by Prisma 8 — remove if schema has @default(now())
  employeeShiftTemplateId: activeStructure.id,
  notes: 'Employment status changed',
  reason: 'Status update',
  managerId,
});
  }
}

// ─── Helper: Send email notification to employee only ────────────────────
async function sendStatusUpdateEmailToEmployee(
  employee: any,
  oldStatus: any,
  newStatus: any,
  reason: string | null,
  managerName: string,
  locale: string,
) {
  try {
    // Get employee profile details
const employeeProfile = await db.orm.public.Profile
  .whereUnique({ id: employee.profileId })
  .select('profileName')
  .include('user', (u) =>
    u
      .select('firstName', 'lastName')
      .include('userEmails', (ue) =>
        ue.where({ _type: 'PRIMARY' }).select('email'),
      ),
  )
  .first();

   const branch = await db.orm.public.Branch
  .whereUnique({ id: employee.branchId })
  .select('name')
  .first();

    const employeeEmail = employeeProfile?.user?.userEmails?.[0]?.email;

    if (!employeeEmail) {
      console.warn('[sendStatusUpdateEmailToEmployee] ⚠️ No email found for employee');
      return;
    }

    // Send email ONLY to employee
    await sendEmploymentStatusUpdateEmail({
      to: employeeEmail,
      recipientName:
        employeeProfile?.profileName ||
        `${employeeProfile?.user?.firstName} ${employeeProfile?.user?.lastName}`,
      oldStatus: oldStatus?.status || 'Active',
      newStatus: newStatus.status,
      reason: reason,
      updatedBy: managerName,
      branchName: branch?.name || 'N/A',
      date: new Date(),
      locale: (locale as any) || 'en',
    });
  } catch (error) {
    console.error('[sendStatusUpdateEmailToEmployee] ❌ Failed to send email:', error);
    // Don't throw - email failure shouldn't stop the status update
  }
}

// ─── Helper: Get manager name ────────────────────────────────────────────
async function getManagerName(profileId: string): Promise<string> {
const managerProfile = await db.orm.public.Profile
  .whereUnique({ id: profileId })
  .select('profileName')
  .include('user', (u) =>
    u.select('firstName', 'lastName'),
  )
  .first();
  return (
    managerProfile?.profileName ||
    `${managerProfile?.user?.firstName} ${managerProfile?.user?.lastName}`.trim() ||
    'System Administrator'
  );
}

// ─── Main Controller ─────────────────────────────────────────────────────
export const updateEmploymentStatus: RequestHandler = async (req, res) => {
  const employeeId = safeParam(req.params['employeeId']);
  const profileId = req.profileId;
  const { employmentStatusId, reason } = req.body;
  const locale = req.locale || 'en';

  if (!employeeId) {
    res.status(400).json({
      success: false,
      message: 'BusemployeeIdiness ID is required',
    });
    return;
  }
  try {
    const managerId = await getManagerId(profileId);
    const managerName = await getManagerName(profileId);
    const employee = await db.orm.public.Employee
  .where({ id: employeeId })
  .select('id', 'branchId', 'profileId')
  .first();

    if (!employee) {
      console.warn('[updateEmploymentStatus] ❌ Employee not found');
      return res.status(404).json({
        success: false,
        error: 'Employee not found',
      });
    }

    if (!employee.branchId) {
      console.warn('[updateEmploymentStatus] ❌ Missing branchId');
      return res.status(400).json({
        success: false,
        error: 'Branch ID is required',
      });
    }

    const employeeProfile = await db.orm.public.Profile
  .whereUnique({ id: employee.profileId })
  .select('profileRole', 'id')
  .first();
    if (employeeProfile?.profileRole === 'OWNER') {
      console.warn('[updateEmploymentStatus] ❌ Cannot change status of business owner');
      return res.status(403).json({
        success: false,
        error: 'Business owners cannot have their employment status modified',
      });
    }

   if (employmentStatusId !== 1) {
  await db.orm.public.Profile
    .where({ id: employeeProfile?.id })
    .update({
      profileStatus: 'INACTIVE',
    });
}

    // Get current status for history
 const currentStatus = await db.orm.public.EmployeeEmploymentStatus
  .where({ employeeId, isActive: true })
  .select('employmentStatusId')
  .first();

await db.orm.public.Employee
  .where({ id: employeeId })
  .update({ isActive: false });
    // Get current status details for email
    const currentStatusDetails = currentStatus?.employmentStatusId
      ? await getEmploymentStatusDetails(currentStatus.employmentStatusId)
      : null;

    await deactivatePreviousStatus(employeeId);

    await deactivateEmploymentType(employeeId);
    // Create new employment status entry
    const newStatus = await createEmploymentStatusEntry(
      employeeId,
      employee.branchId,
      employmentStatusId,
      reason || null,
      managerId,
    );

    // Get new status details
    const statusDetails = await getEmploymentStatusDetails(employmentStatusId);

    // Archive pay data if status is not Active
    await archivePayDataIfNeeded(employeeId, employmentStatusId);

    // Deactivate shift structure if status is not Active
    if (employmentStatusId !== 1) {
      await deactivateShiftStructure(employeeId, managerId);
    }

    // ✅ Send email notification ONLY to employee (not manager)
    await sendStatusUpdateEmailToEmployee(
      employee,
      currentStatusDetails,
      statusDetails,
      reason,
      managerName,
      locale,
    );

    const response = {
      success: true,
      message: 'Employment status updated successfully',
      data: {
        employmentStatus: {
          id: newStatus.id,
          statusId: employmentStatusId,
          statusName: statusDetails?.status,
          description: statusDetails?.description,
          reason: reason || null,
          updatedAt: newStatus.updatedAt,
        },
      },
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('\n==============================');
    console.error('[updateEmploymentStatus] ❌ FATAL ERROR');
    console.error('==============================');
    console.error('[updateEmploymentStatus] Error details:', {
      employeeId,
      profileId,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    });
    console.error('==============================\n');

    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: process.env['NODE_ENV'] === 'development' ? error : undefined,
    });
  }
};

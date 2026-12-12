// import {
//   EmployeeInvitePayload,
//   employeeInviteTemplate,
// } from '../../../employees/bulkInvite/employee-invite.template';
// import { employeeJoinedTemplate } from '../../../profile/profile-employee/employee-joined.template';
// import { shiftEditRequestTemplate } from '../../calendar/notify-managers/shift-edit-request.template';
// import { attendanceAcknowledgedTemplate } from '../../ShiftTrackerData/attendence/late-absence-report-acknowledgeded/attendance-acknowledged.template';
// import {
//   ShiftAttendancePayload,
//   shiftAttendanceTemplate,
// } from '../../ShiftTrackerData/attendence/shift-attendance.template';
// import { NotificationFactory } from './notification.factory';
// import { NotificationService } from './notification.service';

// // Create and configure the factory
// export const notificationFactory = new NotificationFactory();

// notificationFactory.register<ShiftAttendancePayload>(
//   'SHIFT_ATTENDANCE',
//   shiftAttendanceTemplate
// );

// notificationFactory.register<EmployeeInvitePayload>(
//   'EMPLOYEE_INVITE',
//   employeeInviteTemplate
// );

// notificationFactory.register('SHIFT_EDIT_REQUEST', shiftEditRequestTemplate);

// notificationFactory.register(
//   'ATTENDANCE_ACKNOWLEDGED',
//   attendanceAcknowledgedTemplate
// );

// notificationFactory.register('EMPLOYEE_JOINED', employeeJoinedTemplate);

// export const notificationService = new NotificationService(notificationFactory);

// // Export types for use in API routes
// export type { ShiftAttendancePayload, EmployeeInvitePayload };

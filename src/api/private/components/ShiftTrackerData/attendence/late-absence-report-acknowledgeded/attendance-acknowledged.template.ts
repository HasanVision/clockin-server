// import { NotificationTemplate } from '../../../notifications/setup/notification.types';

// export interface AttendanceAcknowledgedPayload {
//   employeeId: string;
//   employeeName: string;
//   managerName: string;
//   actionType: string; // 'LATE' or 'ABSENCE'
//   managerNote?: string;
//   acknowledgedAt: string;
// }

// export const attendanceAcknowledgedTemplate: NotificationTemplate<AttendanceAcknowledgedPayload> =
//   {
//     type: 'INFO',
//     channel: 'WEB',

//     getMetadata: (payload) => ({
//       actionType: 'ATTENDANCE_ACKNOWLEDGED',
//       employeeId: payload.employeeId,
//       employeeName: payload.employeeName,
//       managerName: payload.managerName,
//       originalAction: payload.actionType,
//       managerNote: payload.managerNote,
//       acknowledgedAt: payload.acknowledgedAt,
//     }),

//     getActions: (payload) => [
//       //   {
//       //     label: 'View Details',
//       //     type: 'BUTTON',
//       //     actionKey: 'VIEW_ATTENDANCE_DETAILS',
//       //   },
//     ],

//     getRecipients: async (payload) => {
//       // Send to the employee who made the report
//       return [payload.employeeId];
//     },
//   };

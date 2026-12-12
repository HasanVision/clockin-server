// import { getEmployeeManagersUserIds } from '../../../utils/manager';
// import { NotificationTemplate } from '../../notifications/setup/notification.types';

// export interface ShiftAttendancePayload {
//   employeeId: string;
//   employeeName: string;
//   attendanceAction: string;
//   estimatedArrivalTime?: string;
//   note?: string;
//   shiftTemplateDayId: string;
//   timestamp: string;
//   attendanceActionId: string;
// }

// export const shiftAttendanceTemplate: NotificationTemplate<ShiftAttendancePayload> =
//   {
//     type: 'INFO',
//     channel: 'PUSH',

//     getMetadata: (payload) => ({
//       actionType: payload.attendanceAction,
//       employeeId: payload.employeeId,
//       employeeName: payload.employeeName,
//       estimatedArrivalTime: payload.estimatedArrivalTime,
//       reason: payload.note,
//       shiftTemplateDayId: payload.shiftTemplateDayId,
//       timestamp: payload.timestamp,
//       attendanceActionId: payload.attendanceActionId,
//     }),

//     getActions: (payload) => [
//       {
//         label: 'Acknowledge',
//         type: 'BUTTON',
//         actionKey: 'ACKNOWLEDGED',
//       },
//     ],

//     getRecipients: async (payload) => {
//       return await getEmployeeManagersUserIds(payload.employeeId);
//     },
//   };

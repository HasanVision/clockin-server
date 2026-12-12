// import { NotificationTemplate } from '../../notifications/setup/notification.types';

// export interface ShiftEditRequestPayload {
//   employeeId: string;
//   employeeName: string;
//   shiftId: string;
//   shiftDate: string;
//   originalStartTime: string;
//   originalEndTime: string;
//   requestedStartTime: string;
//   requestedEndTime: string;
//   changeReason: string;
//   managerIds: string[];
//   shiftEditRequestId: string;
// }

// export const shiftEditRequestTemplate: NotificationTemplate<ShiftEditRequestPayload> =
//   {
//     type: 'WARNING',
//     channel: 'WEB',

//     getMetadata: (payload) => ({
//       actionType: 'SHIFT_EDIT_REQUEST',
//       employeeId: payload.employeeId,
//       employeeName: payload.employeeName,
//       shiftId: payload.shiftId,
//       shiftDate: payload.shiftDate,
//       originalStartTime: payload.originalStartTime,
//       originalEndTime: payload.originalEndTime,
//       requestedStartTime: payload.requestedStartTime,
//       requestedEndTime: payload.requestedEndTime,
//       changeReason: payload.changeReason,
//       shiftEditRequestId: payload.shiftEditRequestId,
//     }),

//     getActions: (payload) => [
//       {
//         label: 'Review Request',
//         type: 'BUTTON',
//         actionKey: 'REVIEW_SHIFT_EDIT_REQUEST',
//       },
//     ],

//     getRecipients: async (payload) => {
//       return payload.managerIds;
//     },
//   };

// import {
//   BaseNotificationPayload,
//   NotificationTemplate,
// } from '../../components/notifications/setup/notification.types';

// export interface EmployeeInvitePayload extends BaseNotificationPayload {
//   token: string;
//   recipientUserId: string;
//   businessName: string;
//   email: string;
// }

// export const employeeInviteTemplate: NotificationTemplate<EmployeeInvitePayload> =
//   {
//     type: 'INFO',
//     channel: 'WEB',

//     getMetadata: (payload) => ({
//       token: payload.token,
//       businessName: payload.businessName,
//       email: payload.email,
//       actionType: 'EMPLOYEE_INVITE',
//     }),

//     getActions: (payload) => [
//       {
//         label: 'Accept',
//         type: 'BUTTON',
//         actionKey: 'ACCEPT_INVITE',
//       },
//       {
//         label: 'Reject',
//         type: 'BUTTON',
//         actionKey: 'REJECT_INVITE',
//       },
//     ],

//     getRecipients: async (payload) => {
//       return [payload.recipientUserId];
//     },
//   };

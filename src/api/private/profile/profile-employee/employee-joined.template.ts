// import { NotificationTemplate } from '../../components/notifications/setup/notification.types';
// import { getBranchManagers } from '../../utils/manager';

// export interface EmployeeJoinedPayload {
//   employeeName: string;
//   employeeId: string;
//   businessName: string;
//   branchId: string;
//   joinDate: string;
// }

// export const employeeJoinedTemplate: NotificationTemplate<EmployeeJoinedPayload> =
//   {
//     type: 'INFO',
//     channel: 'WEB',

//     getMetadata: (payload) => ({
//       employeeName: payload.employeeName,
//       employeeId: payload.employeeId,
//       businessName: payload.businessName,
//       branchId: payload.branchId,
//       joinDate: payload.joinDate,
//       actionType: 'EMPLOYEE_JOINED',
//     }),

//     getActions: (payload) => [
//       {
//         label: 'View employees',
//         type: 'BUTTON',
//         actionKey: 'VIEW_EMPLOYEE',
//         // TODO: MAKE EMPLYEE SETUP WIZARD......... OR  You could add a URL here that links to the employee profile
//       },
//       // {
//       //   label: 'Dismiss',
//       //   type: 'BUTTON',
//       //   actionKey: 'DISMISS',
//       // },
//     ],

//     getRecipients: async (payload) => {
//       // This would get all manager user IDs for the branch
//       const managers = await getBranchManagers(payload.branchId);
//       return managers.map((manager) => manager.userId);
//     },
//   };

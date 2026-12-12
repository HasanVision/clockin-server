
export interface EmailTemplate {
  subject: string;
  preheader: string;
  title: string;
  greeting: string;
  message: string;
  shiftDetailsTitle: string;
  changesNotice: string;
  actionRequired: string;

  viewShiftButton: string;
  supportText: string;
  regards: string;
  footer: string;
}

export interface ShiftUpdateEmailData {
  employeeName?: string;
  shiftName: string;
  branchName: string;
  frontendUrl?: string;
}
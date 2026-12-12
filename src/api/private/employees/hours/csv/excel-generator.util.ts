// // excel-generator.util.ts
// import * as ExcelJS from 'exceljs';
// import { ExcelPayrollData } from './excel.types';
// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { EXCEL_MESSAGES } from './excel-messages.config';




// export class ExcelGeneratorUtil {
//   static async generatePayrollExcel(
//     data: ExcelPayrollData,
//     locale: Locale = 'en'
//   ): Promise<Buffer> {
//     const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//     const effectiveLocale = supportedLocales.includes(locale) ? locale : 'en';
//     const messages = EXCEL_MESSAGES[effectiveLocale];
//     const isRTL = effectiveLocale === 'ar';

//     const workbook = new ExcelJS.Workbook();
//     workbook.creator = 'Payroll System';
//     workbook.created = new Date();
//     workbook.properties.date1904 = true;

//     if (data.timezone) {
//       workbook.subject = `Timezone: ${data.timezone.branchTimezone}`;
//     }

//     // Set RTL if needed
//     if (isRTL) {
//       workbook.views = [
//         {
//           x: 0,
//           y: 0,
//           width: 10000,
//           height: 20000,
//           firstSheet: 0,
//           activeTab: 0,
//           visibility: 'visible',
//         },
//       ];
//     }

//     // Create worksheets
//     const summarySheet = workbook.addWorksheet(messages.summarySheet, {
//       pageSetup: { orientation: 'landscape' },
//     });
//     const shiftDetailsSheet = workbook.addWorksheet(messages.shiftDetailsSheet, {
//       pageSetup: { orientation: 'landscape' },
//     });
//     const weeklyBreakdownSheet = workbook.addWorksheet(messages.weeklyBreakdownSheet, {
//       pageSetup: { orientation: 'landscape' },
//     });

//     // Add timezone info sheet if timezone data exists
//     if (data.timezone) {
//       const timezoneSheet = workbook.addWorksheet('Timezone Info');
//       timezoneSheet.addRow(['Branch Timezone', data.timezone.branchTimezone]);
//       timezoneSheet.addRow(['Current Branch Time', data.timezone.branchCurrentTime]);
//       timezoneSheet.addRow(['Report Generated', new Date().toISOString()]);
      
//       // Style the timezone sheet
//       const tzHeaderRow = timezoneSheet.getRow(1);
//       tzHeaderRow.eachCell(cell => {
//         cell.font = { bold: true };
//         cell.fill = {
//           type: 'pattern',
//           pattern: 'solid',
//           fgColor: { argb: 'FFE6E6E6' },
//         };
//       });
      
//       // Auto-size timezone sheet columns
//       timezoneSheet.columns.forEach(column => {
//         column.width = 20;
//       });
//     }

//     // Apply RTL to sheets if needed
//     if (isRTL) {
//       [summarySheet, shiftDetailsSheet, weeklyBreakdownSheet].forEach(sheet => {
//         sheet.views = [{ rightToLeft: true, showGridLines: true }];
//       });
//     }

//     // Style definitions
//     const titleStyle: Partial<ExcelJS.Style> = {
//       font: { bold: true, size: 14, name: 'Arial' },
//       alignment: { horizontal: isRTL ? 'right' : 'left', vertical: 'middle' },
//     };

//     const headerStyle: Partial<ExcelJS.Style> = {
//       font: { bold: true, size: 11, name: 'Arial', color: { argb: 'FFFFFFFF' } },
//       fill: {
//         type: 'pattern',
//         pattern: 'solid',
//         fgColor: { argb: 'FF4F81BD' },
//       },
//       alignment: { horizontal: 'center', vertical: 'middle' },
//       border: {
//         top: { style: 'thin' },
//         left: { style: 'thin' },
//         bottom: { style: 'thin' },
//         right: { style: 'thin' },
//       },
//     };

//     const cellStyle: Partial<ExcelJS.Style> = {
//       alignment: { vertical: 'middle' },
//       border: {
//         top: { style: 'thin' },
//         left: { style: 'thin' },
//         bottom: { style: 'thin' },
//         right: { style: 'thin' },
//       },
//     };

//     const moneyStyle: Partial<ExcelJS.Style> = {
//       ...cellStyle,
//       numFmt: '#,##0.00',
//       alignment: { horizontal: 'right', vertical: 'middle' },
//     };

//     const numberStyle: Partial<ExcelJS.Style> = {
//       ...cellStyle,
//       numFmt: '#,##0.00',
//       alignment: { horizontal: 'right', vertical: 'middle' },
//     };

//     // Populate Summary Sheet
//     await this.populateSummarySheet(
//       summarySheet,
//       data,
//       messages,
//       titleStyle,
//       headerStyle,
//       cellStyle,
//       moneyStyle,
//       numberStyle,
//       isRTL
//     );

//     // Populate Shift Details Sheet
//     await this.populateShiftDetailsSheet(
//       shiftDetailsSheet,
//       data,
//       messages,
//       headerStyle,
//       cellStyle,
//       moneyStyle,
//       numberStyle,
//       isRTL
//     );

//     // Populate Weekly Breakdown Sheet
//     await this.populateWeeklyBreakdownSheet(
//       weeklyBreakdownSheet,
//       data,
//       messages,
//       headerStyle,
//       cellStyle,
//       moneyStyle,
//       numberStyle,
//       isRTL
//     );

//     // Auto-size columns for all sheets
//     this.autoSizeColumns(summarySheet);
//     this.autoSizeColumns(shiftDetailsSheet);
//     this.autoSizeColumns(weeklyBreakdownSheet);
//     if (data.timezone) {
//       this.autoSizeColumns(workbook.getWorksheet('Timezone Info'));
//     }

//     const buffer = await workbook.xlsx.writeBuffer();
//     return Buffer.from(buffer);
//   }

//   private static autoSizeColumns(sheet: ExcelJS.Worksheet | undefined): void {
//     if (!sheet || !sheet.columns) return;
    
//     // Get all columns that have data and are not undefined
//     const columns = sheet.columns.filter((col): col is ExcelJS.Column => col !== undefined && col.number !== undefined);
    
//     for (const column of columns) {
//       let maxLength = 0;
//       const columnNumber = column.number;
      
//       // Iterate through each row in the sheet
//       sheet.eachRow({ includeEmpty: false }, (row) => {
//         try {
//           const cell = row.getCell(columnNumber);
//           if (cell && cell.value) {
//             let cellValue = '';
            
//             // Handle different cell value types
//             if (typeof cell.value === 'string') {
//               cellValue = cell.value;
//             } else if (typeof cell.value === 'number') {
//               cellValue = cell.value.toString();
//             } else if (cell.value && typeof cell.value === 'object') {
//               // Handle rich text or formula results
//               cellValue = cell.text || JSON.stringify(cell.value);
//             } else if (cell.value) {
//               cellValue = String(cell.value);
//             }
            
//             maxLength = Math.max(maxLength, cellValue.length);
//           }
//         } catch (error) {
//           // Skip cells that cause errors
//           console.warn(`Error reading cell at column ${columnNumber}:`, error);
//         }
//       });
      
//       // Set width with min/max constraints (min 10, max 50)
//       const calculatedWidth = Math.min(Math.max(maxLength + 2, 10), 50);
//       if (column.width !== calculatedWidth) {
//         column.width = calculatedWidth;
//       }
//     }
//   }

//   private static async populateSummarySheet(
//     sheet: ExcelJS.Worksheet,
//     data: ExcelPayrollData,
//     messages: any,
//     titleStyle: Partial<ExcelJS.Style>,
//     headerStyle: Partial<ExcelJS.Style>,
//     cellStyle: Partial<ExcelJS.Style>,
//     moneyStyle: Partial<ExcelJS.Style>,
//     numberStyle: Partial<ExcelJS.Style>,
//     isRTL: boolean
//   ): Promise<void> {
//     let rowIndex = 1;

//     // Title
//     const titleRow = sheet.getRow(rowIndex);
//     const titleCell = titleRow.getCell(1);
//     titleCell.value = messages.payrollReport;
//     titleCell.style = titleStyle;
//     sheet.mergeCells(`A${rowIndex}:D${rowIndex}`);
//     rowIndex += 2;

//     // Employee Information Section
//     const sectionHeaderStyle = { ...headerStyle, font: { bold: true, size: 12 } };
//     const infoHeader = sheet.getRow(rowIndex);
//     infoHeader.getCell(1).value = messages.employeeInformation;
//     infoHeader.getCell(1).style = sectionHeaderStyle;
//     sheet.mergeCells(`A${rowIndex}:D${rowIndex}`);
//     rowIndex++;

//      const infoData = [
//     [messages.employeeName, data.employee.name], // This will be the full name
//     // [messages.employeeId, data.employee.id], // no need maybe put it from the ...
//     [messages.payPeriod, `${this.formatDate(data.payPeriod.startDate)} - ${this.formatDate(data.payPeriod.endDate)}`],
//     [messages.currency, data.currency],
//   ];


//     // Add timezone info if available
//     if (data.timezone) {
//       infoData.push(['Timezone', data.timezone.branchTimezone]);
//     }

//     infoData.forEach(([label, value]) => {
//       const labelCell = sheet.getRow(rowIndex).getCell(1);
//       labelCell.value = label;
//       labelCell.style = { ...cellStyle, font: { bold: true } };
      
//       const valueCell = sheet.getRow(rowIndex).getCell(2);
//       valueCell.value = value;
//       valueCell.style = cellStyle;
      
//       rowIndex++;
//     });
//     rowIndex++;

//     // Summary Section
//     const summaryHeader = sheet.getRow(rowIndex);
//     summaryHeader.getCell(1).value = messages.summary;
//     summaryHeader.getCell(1).style = sectionHeaderStyle;
//     sheet.mergeCells(`A${rowIndex}:D${rowIndex}`);
//     rowIndex++;

//     const summaryData = [
//       [messages.totalShifts, data.summary.totalShifts],
//       [messages.holidayShifts, data.summary.holidayShifts],
//       [messages.totalHolidayHours, data.summary.totalHolidayHours],
//       [messages.totalHolidayEarnings, data.summary.totalHolidayEarnings],
//       [messages.totalGrossHours, data.summary.totalGrossDurationHours],
//       [messages.totalNetHours, data.summary.totalNetDurationHours],
//       [messages.totalBreakHours, data.summary.totalBreakDurationHours],
//       [messages.totalBreaks, data.summary.totalBreakCount],
//       [messages.totalMinutesLate, data.summary.totalMinutesLate],
//       [messages.totalMinutesEarly, data.summary.totalMinutesEarly],
//       [messages.regularHours, data.summary.totalRegularHours],
//       [messages.overtimeHours, data.summary.totalOvertimeHours],
//       [messages.doubleTimeHours, data.summary.totalDoubleTimeHours],
//       [messages.premiumHours, data.summary.totalPremiumHours],
//       [messages.regularEarnings, data.summary.totalRegularEarnings],
//       [messages.overtimeEarnings, data.summary.totalOvertimeEarnings],
//       [messages.totalEarnings, data.summary.totalEarnings],
//       [messages.onTimeArrivals, `${data.summary.onTimeArrivalCount} (${data.summary.onTimeArrivalRate}%)`],
//       [messages.onTimeDepartures, `${data.summary.onTimeDepartureCount} (${data.summary.onTimeDepartureRate}%)`],
//       [messages.avgTimelinessScore, data.summary.averageTimelinessScore],
//     ];

//     summaryData.forEach(([label, value]) => {
//       const labelCell = sheet.getRow(rowIndex).getCell(1);
//       labelCell.value = label;
//       labelCell.style = { ...cellStyle, font: { bold: true } };
      
//       const valueCell = sheet.getRow(rowIndex).getCell(2);
//       valueCell.value = value;
      
//       if (typeof value === 'number') {
//         if (label === messages.totalEarnings || 
//             label === messages.regularEarnings || 
//             label === messages.overtimeEarnings ||
//             label === messages.totalHolidayEarnings) {
//           valueCell.style = moneyStyle;
//         } else {
//           valueCell.style = numberStyle;
//         }
//       } else {
//         valueCell.style = cellStyle;
//       }
      
//       rowIndex++;
//     });
//   }

// private static async populateShiftDetailsSheet(
//   sheet: ExcelJS.Worksheet,
//   data: ExcelPayrollData,
//   messages: any,
//   headerStyle: Partial<ExcelJS.Style>,
//   cellStyle: Partial<ExcelJS.Style>,
//   moneyStyle: Partial<ExcelJS.Style>,
//   numberStyle: Partial<ExcelJS.Style>,
//   isRTL: boolean
// ): Promise<void> {
//   // Get timezone from data
//   const timezone = data.timezone?.branchTimezone;
  
//   // Add timezone note
//   if (timezone) {
//     const timezoneNote = `All times are in ${timezone} timezone`;
//     const noteRow = sheet.addRow([timezoneNote]);
//     noteRow.getCell(1).style = {
//       font: { italic: true, size: 10 },
//       alignment: { horizontal: isRTL ? 'right' : 'left' }
//     };
//     sheet.addRow([]); // Empty row for spacing
//   }

//   // Headers with separate Date and Time columns
//   const headers = [
//     messages.startDate,
//     messages.startTime,
//     messages.endDate,
//     messages.endTime,
//     messages.shiftType,
//     messages.duration,
//     messages.netHours,
//     messages.breakDuration,
//     messages.regularHours,
//     messages.overtimeHours,
//     messages.doubleTimeHours,
//     messages.earnings,
//     messages.overtimeEarnings,
//     messages.totalEarnings,
//     messages.timelinessScore,
//     messages.weekNumber,
//     messages.holiday,
//     messages.status,
//     messages.late,
//     messages.early,
//     messages.breaks
//   ];

//   const headerRow = sheet.addRow(headers);
//   headerRow.eachCell(cell => {
//     cell.style = headerStyle;
//   });

//   // Data rows
//   if (data.shifts && data.shifts.length > 0) {
//     data.shifts.forEach(shift => {
//       const startDate = new Date(shift.startTime);
//       const endDate = shift.endTime ? new Date(shift.endTime) : null;
      
//       // Format dates and times with timezone
//       const startDateFormatted = this.formatDateOnly(startDate, timezone);
//       const startTimeFormatted = this.formatTimeOnly(startDate, timezone);
//       const endDateFormatted = endDate ? this.formatDateOnly(endDate, timezone) : '-';
//       const endTimeFormatted = endDate ? this.formatTimeOnly(endDate, timezone) : '-';
      
//       // Detect if shift is overnight (in branch timezone)
//       const startDateInTz = new Date(startDate.toLocaleString('en-US', { timeZone: timezone }));
//       const endDateInTz = endDate ? new Date(endDate.toLocaleString('en-US', { timeZone: timezone })) : null;
//       const isOvernight = endDateInTz && startDateInTz.getDate() !== endDateInTz.getDate();
      
//       const breakDurationMinutes = shift.shiftTotalbreakDurationMinutes || 0;

//       const row = sheet.addRow([
//         startDateFormatted,
//         startTimeFormatted,
//         endDateFormatted,
//         endTimeFormatted,
//         shift.shiftType || 'regular',
//         this.formatDuration(shift.grossShiftDurationMinutes || 0),
//         shift.netShiftDurationHours || 0,
//         this.formatDuration(breakDurationMinutes),
//         shift.regularHours || 0,
//         shift.overtimeHours || 0,
//         shift.doubleTimeHours || 0,
//         shift.earnings || 0,
//         shift.overtimeEarnings || 0,
//         shift.totalEarnings || 0,
//         shift.timelinessScore || 0,
//         shift.ISOWeekNumber || 0,
//         shift.isHoliday ? messages.yes : messages.no,
//         shift.status || 'completed',
//         shift.minLate || 0,
//         shift.minEarly || 0,
//         shift.breakCount || 0
//       ]);

//       // Apply styles based on column type
//       row.eachCell((cell, colNumber) => {
//         const isMoneyColumn = [12, 13, 14].includes(colNumber);
//         const isNumberColumn = [6, 7, 8, 9, 10, 11, 15, 19, 20, 21].includes(colNumber);
        
//         if (isMoneyColumn) {
//           cell.style = moneyStyle;
//         } else if (isNumberColumn) {
//           cell.style = numberStyle;
//         } else {
//           cell.style = cellStyle;
//         }
//       });

//       // Highlight overnight shifts
//       if (isOvernight) {
//         const endDateCell = row.getCell(3);
//         endDateCell.style = {
//           ...endDateCell.style,
//           font: { bold: true, color: { argb: 'FFE67E22' } }
//         };
//       }
//     });
//   }
// }

//   private static async populateWeeklyBreakdownSheet(
//     sheet: ExcelJS.Worksheet,
//     data: ExcelPayrollData,
//     messages: any,
//     headerStyle: Partial<ExcelJS.Style>,
//     cellStyle: Partial<ExcelJS.Style>,
//     moneyStyle: Partial<ExcelJS.Style>,
//     numberStyle: Partial<ExcelJS.Style>,
//     isRTL: boolean
//   ): Promise<void> {
//     // Headers
//     const headers = [
//       messages.weekNumber,
//       messages.totalHours,
//       messages.regularHours,
//       messages.overtimeHours,
//       messages.doubleTimeHours,
//       messages.premiumHours,
//       messages.shiftCount
//     ];

//     const headerRow = sheet.addRow(headers);
//     headerRow.eachCell(cell => {
//       cell.style = headerStyle;
//     });

//     // Data rows
//     if (data.summary.weeklyBreakdown && data.summary.weeklyBreakdown.length > 0) {
//       data.summary.weeklyBreakdown.forEach(week => {
//         const row = sheet.addRow([
//           week.weekNumber || 0,
//           week.totalHours || 0,
//           week.totalRegularHours || 0,
//           week.totalOvertimeHours || 0,
//           week.totalDoubleTimeHours || 0,
//           week.totalPremiumHours || 0,
//           week.shiftCount || 0
//         ]);

//         row.eachCell((cell, colNumber) => {
//           if (colNumber > 1 && colNumber < 7) {
//             cell.style = numberStyle;
//           } else {
//             cell.style = cellStyle;
//           }
//         });
//       });
//     }
//   }

//   private static formatDate(dateStr: string | Date): string {
//     const date = new Date(dateStr);
//     return date.toLocaleDateString('en-CA'); // YYYY-MM-DD format
//   }

// private static formatDateOnly(date: Date, timezone?: string): string {
//   if (!timezone) {
//     return date.toLocaleDateString('en-CA');
//   }
  
//   // Convert to branch timezone
//   return new Intl.DateTimeFormat('en-CA', {
//     timeZone: timezone,
//     year: 'numeric',
//     month: '2-digit',
//     day: '2-digit'
//   }).format(date);
// }


// private static formatTimeOnly(date: Date, timezone?: string): string {
//   if (!timezone) {
//     return date.toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: false
//     });
//   }
  
//   // Convert to branch timezone
//   return new Intl.DateTimeFormat('en-US', {
//     timeZone: timezone,
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: false
//   }).format(date);
// }

//   private static formatDuration(minutes: number): string {
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     return `${hours}h ${mins}m`;
//   }
// }
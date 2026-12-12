// // services/shift-statistics.service.ts
// import { 
//   calculateShiftStatistics, 
 
//   getEmployeeCountForShift, 
 

//   ShiftStatistics,
// } from '../utils/shiftEmployeeCount';

// export class ShiftStatisticsService {
//   /**
//    * Get employee count for a shift
//    */
//   static async getEmployeeCount(shiftId: string): Promise<number> {
//     const employeeCount = await getEmployeeCountForShift(shiftId);

//     return employeeCount;
//   }


//   /**
//    * Calculate shift statistics (without employee names)
//    */
//   static calculateStatistics(shiftWithDates: any, employeeCount: number): ShiftStatistics {
//     const startTime = Date.now();
//     const statistics = calculateShiftStatistics(shiftWithDates, employeeCount);
//     const duration = Date.now() - startTime;
    
//     return statistics;
//   }



// }
// services/shift-transformer.service.ts
export class ShiftDataTransformer {
  /**
   * Convert Prisma shift data to API response format (with ISO strings)
   */
  static toApiResponse(shiftDetails: any): any {
    return {
      id: shiftDetails.id,
      branchId: shiftDetails.branchId,
      shiftName: shiftDetails.shiftName,
      description: shiftDetails.description,
      isActive: shiftDetails.isActive,
      createdAt: shiftDetails.createdAt.toISOString(),
      updatedAt: shiftDetails.updatedAt.toISOString(),
      shiftTemplatedays: shiftDetails.shiftTemplatedays.map((day: any) => ({
        id: day.id,
        shiftTemplateId: day.shiftTemplateId,
        weekdayId: day.weekdayId,
        startTime: day.startTime.toISOString(),
        endTime: day.endTime.toISOString(),
        isEndNextDay: day.isEndNextDay,
        isActive: day.isActive,
        version: day.version,
        createdAt: day.createdAt.toISOString(),
        updatedAt: day.updatedAt.toISOString(),
        archivedAt: day.archivedAt?.toISOString() || null,
        weekday: day.weekday ? {
          id: day.weekday.id,
          name: day.weekday.name,
        } : undefined,
        shiftTemplateBreaks: day.shiftTemplateBreaks.map((breakItem: any) => ({
          id: breakItem.id,
          shiftDayTemplateId: breakItem.shiftDayTemplateId,
          name: breakItem.name,
          startTime: breakItem.startTime.toISOString(),
          endTime: breakItem.endTime.toISOString(),
          isEndNextDay: breakItem.isEndNextDay,
          isActive: breakItem.isActive,
          createdAt: breakItem.createdAt.toISOString(),
          updatedAt: breakItem.updatedAt.toISOString(),
          archivedAt: breakItem.archivedAt?.toISOString() || null,
        })),
      })),
    };
  }

  /**
   * Keep Date objects for internal processing
   */
  static toInternalFormat(shiftDetails: any): any {
    return {
      ...shiftDetails,
      shiftTemplatedays: shiftDetails.shiftTemplatedays.map((day: any) => ({
        ...day,
        shiftTemplateBreaks: day.shiftTemplateBreaks.map((breakItem: any) => ({
          ...breakItem,
        })),
      })),
    };
  }
}
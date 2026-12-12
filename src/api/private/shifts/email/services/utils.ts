/**
 * Convert shift data with ISO strings to Date objects for the UI
 */
export function convertShiftToUiFormat(shiftData: any): any {
  if (!shiftData?.data?.shift) return shiftData;

  return {
    ...shiftData,
    data: {
      ...shiftData.data,
      shift: {
        ...shiftData.data.shift,
        createdAt: shiftData.data.shift.createdAt,
        updatedAt: shiftData.data.shift.updatedAt,
        shiftTemplatedays:
          shiftData.data.shift.shiftTemplatedays?.map((day: any) => ({
            ...day,
            startTime: new Date(day.startTime),
            endTime: new Date(day.endTime),
            createdAt: day.createdAt,
            updatedAt: day.updatedAt,
            shiftTemplateBreaks:
              day.shiftTemplateBreaks?.map((breakItem: any) => ({
                ...breakItem,
                startTime: new Date(breakItem.startTime),
                endTime: new Date(breakItem.endTime),
                createdAt: breakItem.createdAt,
                updatedAt: breakItem.updatedAt,
              })) || [],
          })) || [],
      },
    },
  };
}

/**
 * Convert shift data with Date objects back to ISO strings for API calls
 */
export function convertShiftToApiFormat(shiftData: any): any {
  if (!shiftData?.data?.shift) return shiftData;

  return {
    ...shiftData,
    data: {
      ...shiftData.data,
      shift: {
        ...shiftData.data.shift,
        shiftTemplatedays:
          shiftData.data.shift.shiftTemplatedays?.map((day: any) => ({
            ...day,
            startTime: day.startTime,
            endTime: day.endTime,
            shiftTemplateBreaks:
              day.shiftTemplateBreaks?.map((breakItem: any) => ({
                ...breakItem,
                startTime: breakItem.startTime,
                endTime: breakItem.endTime,
              })) || [],
          })) || [],
      },
    },
  };
}

export function combineDateAndTime(baseDate: Date, timeOnly: Date): Date {
  const result = new Date(baseDate);
  result.setHours(
    timeOnly.getHours(),
    timeOnly.getMinutes(),
    timeOnly.getSeconds(),
    0
  );
  return result;
}

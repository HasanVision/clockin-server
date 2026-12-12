export function formatDateForTimezone(
  dateString: string,
  timezone: string
): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch (error: any) {
    console.warn('Invalid timezone:', timezone, 'using UTC as fallback');
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  }
}

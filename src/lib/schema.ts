const CODES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function toSchemaHours(weekly: ([string, string] | null)[]): string[] {
  return weekly.flatMap((hours, day) =>
    hours ? [`${CODES[day]} ${hours[0]}-${hours[1]}`] : [],
  );
}
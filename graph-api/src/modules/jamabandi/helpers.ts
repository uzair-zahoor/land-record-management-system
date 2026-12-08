export function formatJamabandiBatch(fromYear: number, toYear: number): string {
  return `${fromYear}-${String(toYear).slice(-2)}`;
}

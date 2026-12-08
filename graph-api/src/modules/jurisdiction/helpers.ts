export function formatJurisdictionCode(prefix: string, code: string): string {
  return `${prefix.toUpperCase()}-${code.toUpperCase().trim()}`;
}

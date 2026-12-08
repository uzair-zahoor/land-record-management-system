export function generateGirdawariNumber(year: number): string {
  return `GRD-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
}


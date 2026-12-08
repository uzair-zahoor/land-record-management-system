export function generateMutationNumber(): string {
  return `INT-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
}


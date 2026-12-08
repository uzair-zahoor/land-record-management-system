export function marlaToKanalMarla(totalMarla: number): { kanal: number; marla: number } {
  const kanal = Math.floor(totalMarla / 20);
  const marla = Number((totalMarla % 20).toFixed(2));
  return { kanal, marla };
}


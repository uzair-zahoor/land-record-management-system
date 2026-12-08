export function formatKhatauniLabel(khatauniNumber: string, season: 'Rabi' | 'Kharif', year: number): string {
  return `Khatauni #${khatauniNumber} (${season} ${year})`;
}

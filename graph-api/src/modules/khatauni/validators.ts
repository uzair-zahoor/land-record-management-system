import { z } from 'zod';

export const createKhatauniValidator = z.object({
  khatauniNumber: z.string().min(1),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  season: z.enum(['Rabi', 'Kharif']),
  recordYear: z.number().int().min(1947),
});

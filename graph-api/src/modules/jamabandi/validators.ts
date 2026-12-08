import { z } from 'zod';

export const createJamabandiValidator = z.object({
  jamabandiBatch: z.string().min(1),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  fromYear: z.number().int().min(1947),
  toYear: z.number().int().min(1947),
  season: z.enum(['Rabi', 'Kharif']),
  preparedBy: z.string().min(1),
});

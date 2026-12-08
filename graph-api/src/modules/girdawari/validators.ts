import { z } from 'zod';

export const createGirdawariValidator = z.object({
  season: z.enum(['Rabi', 'Kharif']),
  year: z.number().int().min(1947),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  parcel: z.string().min(1),
  cultivator: z.string().min(1),
  cropName: z.string().min(1),
  cropAreaMarla: z.number().nonnegative(),
  inspectedBy: z.string().min(1),
});


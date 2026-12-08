import { z } from 'zod';

export const createParcelValidator = z.object({
  khasraNumber: z.string().min(1),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  province: z.string().min(1),
  totalArea: z.number().positive(),
});


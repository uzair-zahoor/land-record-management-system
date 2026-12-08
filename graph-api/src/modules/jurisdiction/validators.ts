import { z } from 'zod';

export const createMouzaValidator = z.object({
  code: z.string().min(2),
  nameEn: z.string().min(2),
  nameUr: z.string().min(2),
  patwarCircle: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  province: z.string().min(1),
});

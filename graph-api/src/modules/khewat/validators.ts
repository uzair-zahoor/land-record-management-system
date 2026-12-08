import { z } from 'zod';

export const createKhewatValidator = z.object({
  khewatNumber: z.string().min(1),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  recordYear: z.number().int().min(1947),
});

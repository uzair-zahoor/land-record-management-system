import { z } from 'zod';

export const createLandownerValidator = z.object({
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, 'CNIC must follow 12345-1234567-1 format'),
  nameEn: z.string().min(2),
  nameUr: z.string().min(2),
  fatherNameEn: z.string().min(2),
  fatherNameUr: z.string().min(2),
  gender: z.enum(['Male', 'Female', 'Other']),
  province: z.string().min(1),
  district: z.string().min(1),
  tehsil: z.string().min(1),
});


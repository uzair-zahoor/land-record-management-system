import { z } from 'zod';

export const createFardValidator = z.object({
  purpose: z.enum([
    'Record_Check',
    'Sale_Deed',
    'Bank_Loan',
    'Court_Submission',
    'Personal',
    'Other',
  ]),
  landowner: z.string().min(1),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  parcels: z.array(z.string()).min(1),
  totalAreaMarla: z.number().nonnegative(),
  feePaid: z.number().nonnegative().optional(),
  issuedBy: z.string().min(1),
  remarks: z.string().optional(),
});


import { z } from 'zod';

export const createMutationValidator = z.object({
  mutationType: z.enum([
    'Sale',
    'Inheritance',
    'Gift',
    'Partition',
    'Mortgage',
    'Exchange',
    'Lease',
    'Court_Order',
    'Correction',
  ]),
  mouza: z.string().min(1),
  tehsil: z.string().min(1),
  district: z.string().min(1),
  province: z.string().min(1),
  parcel: z.string().min(1),
  totalAreaAffected: z.number().positive(),
  enteredBy: z.string().min(1),
});


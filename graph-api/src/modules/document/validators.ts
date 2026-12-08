import { z } from 'zod';

export const createDocumentValidator = z.object({
  title: z.string().min(2),
  documentType: z.enum([
    'Sale_Deed',
    'Inheritance_Certificate',
    'Court_Order',
    'Identity_Document',
    'Survey_Map',
    'Mutation_Order',
    'Fard_Copy',
    'Other',
  ]),
  fileName: z.string().min(1),
  storageUrl: z.string().min(1),
  uploadedBy: z.string().min(1),
});


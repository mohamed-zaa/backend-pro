
import { z } from 'zod';

export const createTransactionSchema = z.object({

  title: z.string()
    .trim()
    .min(1, 'Title is required'),

  amount: z.coerce.number()
    .positive('Amount must be greater than zero'),

  type: z.enum(['income', 'expense'], {
    error: 'Type must be income or expense'
  }),

  category: z.string()
    .trim()
    .min(1, 'Category is required'),

  date: z.coerce.date().optional()

});


export const updateTransactionSchema = z.object({
  title: z.string().trim().min(1).optional(),

  amount: z.coerce.number()
    .positive('Amount must be greater than zero')
    .optional(),

  type: z.enum(['income', 'expense']).optional(),

  category: z.string().trim().min(1).optional(),

  date: z.coerce.date().optional()
}).refine(
  data => Object.keys(data).length > 0,
  {
    message: 'At least one field is required'
  }
);

import { z } from 'zod';

export const userValidationSchema = z.object({
    body: z.object({
        user: z.object({
            id: z.string().min(1, 'Id is required'),

            name: z.string()
                .trim()
                .min(1, 'Name is required')
                .max(20, 'Name can not be more than 20 characters'),

            email: z.string().email('Invalid email address'),

            password: z.string().min(1, 'Password is required'),
        }),
    }),
});
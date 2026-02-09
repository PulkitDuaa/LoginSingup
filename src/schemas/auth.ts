import { z } from 'zod';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/;

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .regex(EMAIL_PATTERN, 'Enter a valid email'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z
      .string()
      .min(1, 'Email is required')
      .regex(EMAIL_PATTERN, 'Enter a valid email'),
    phone: z
      .string()
      .refine(
        (val) => val === '' || /^\d{10}$/.test(val),
        'Phone must be 10 digits',
      ),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(STRONG_PASSWORD, 'Must include uppercase, number, and special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    terms: z
      .boolean()
      .refine((val) => val === true, { message: 'You must accept the terms' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;

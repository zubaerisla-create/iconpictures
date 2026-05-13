// lib/interface/doctor/doctor.interface.ts
import { z } from 'zod';
import { passwordSchema } from '../shared/shared.interface';

// Simplified schema - only what's needed for registration
export const doctorSignupSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type DoctorSignupFormData = z.infer<typeof doctorSignupSchema>;

// API Response type
export interface DoctorSignupResponse {
  message: string;
  email: string;
}

export interface DoctorSignupError {
  message?: string;
  email?: string[];
  password?: string[];
  full_name?: string[];
  [key: string]: any;
}

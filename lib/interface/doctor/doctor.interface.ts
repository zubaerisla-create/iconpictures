import { z } from 'zod';
import { passwordSchema, phoneNumberSchema } from '../shared/shared.interface';


export const doctorSignupSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    phoneNumber: phoneNumberSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type DoctorSignupFormData = z.infer<typeof doctorSignupSchema>;


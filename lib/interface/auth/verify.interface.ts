import { z } from 'zod';


export const otpVerificationSchema = z.object({
    otp: z
        .string()
        .length(5, 'OTP must be exactly 5 digits')
        .regex(/^\d+$/, 'OTP must contain only numbers'),
});

export type OTPVerificationFormData = z.infer<typeof otpVerificationSchema>;

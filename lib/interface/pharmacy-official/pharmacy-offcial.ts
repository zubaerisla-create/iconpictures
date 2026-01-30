import { z } from 'zod';
import { passwordSchema, phoneNumberSchema } from '../shared/shared.interface';


export const pharmacySignupSchema = z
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

export type PharmacySignupFormData = z.infer<typeof pharmacySignupSchema>;

export const pharmacyOfficialDetailsSchema = z.object({
  pharmacyName: z.string().min(2, 'Pharmacy name is required'),
  licenseNumber: z.string().min(5, 'License number is required'),
  drugLicenseValidityDate: z.string().min(1, 'Validity date is required'),
  gstTaxId: z.string().min(5, 'GST/BIN/Tax ID is required'),
  registrationCertificate: z
    .instanceof(File)
    .refine((file) => file.size <= 5000000, 'File size must be less than 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type),
      'Only JPG, JPEG, PNG files are allowed'
    )
    .optional(),
});

export type PharmacyOfficialDetailsFormData = z.infer<
  typeof pharmacyOfficialDetailsSchema
>;

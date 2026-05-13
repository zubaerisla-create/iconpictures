import { z } from 'zod';

// ==================== Reusable Schemas ====================

const phoneNumberSchema = z
  .string()
  .min(10, 'Phone number must be at least 10 digits')
  .max(15, 'Phone number must not exceed 15 digits')
  .regex(/^\+?\d+$/, 'Please enter a valid phone number');

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// ==================== Hospital Signup Schema ====================

export const hospitalSignupSchema = z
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

export type HospitalSignupFormData = z.infer<typeof hospitalSignupSchema>;

// ==================== Hospital Official Details Schema ====================

export const hospitalOfficialDetailsSchema = z.object({
  hospitalName: z.string().min(2, 'Hospital name is required'),
  registrationNumber: z.string().min(5, 'Registration number is required'),
  location: z.string().min(3, 'Location is required'),
  typeOfHospital: z.string().min(1, 'Type of hospital is required'),
  specialties: z.array(z.string()).min(1, 'Please select at least one specialty'),
  registrationCertificate: z
    .instanceof(File)
    .refine((file) => file.size <= 5000000, 'File size must be less than 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type),
      'Only JPG, JPEG, PNG files are allowed'
    )
    .optional(),
});

export type HospitalOfficialDetailsFormData = z.infer<typeof hospitalOfficialDetailsSchema>;

// ==================== Specialty Options ====================

export interface SpecialtyOption {
  value: string;
  label: string;
}

export const SPECIALTY_OPTIONS: SpecialtyOption[] = [
  { value: 'cardiology', label: 'Cardiology' },
  { value: 'general-medicine', label: 'General Medicine' },
  { value: 'orthopaedics', label: 'Orthopaedics' },
  { value: 'pediatrics', label: 'Pediatrics' },
  { value: 'neurology', label: 'Neurology' },
  { value: 'dermatology', label: 'Dermatology' },
  { value: 'oncology', label: 'Oncology' },
  { value: 'psychiatry', label: 'Psychiatry' },
  { value: 'radiology', label: 'Radiology' },
  { value: 'anesthesiology', label: 'Anesthesiology' },
];

// ==================== Hospital Types ====================

export const HOSPITAL_TYPES = [
  'Public/Government',
  'Private',
  'Semi-Government',
  'Specialized',
  'Teaching Hospital',
] as const;

export type HospitalType = typeof HOSPITAL_TYPES[number];

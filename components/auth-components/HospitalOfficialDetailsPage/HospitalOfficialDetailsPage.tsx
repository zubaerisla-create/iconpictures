'use client';

import { useState } from 'react';
import { Select, SelectOption } from '../Select/Select';
import { HospitalOfficialDetailsFormData, hospitalOfficialDetailsSchema } from '@/lib/interface/hospital/hospital.interface';
import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { FileUpload } from '../PharmacySignupPage/FileUpload';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { ZodError } from 'zod';

const SPECIALTY_OPTIONS: SelectOption[] = [
  { value: 'cardiology', label: 'Cardiology' },
  { value: 'general-medicine', label: 'General Medicine' },
  { value: 'orthopaedics', label: 'Orthopaedics' },
  { value: 'pediatrics', label: 'Pediatrics' },
  { value: 'neurology', label: 'Neurology' },
  { value: 'dermatology', label: 'Dermatology' },
  { value: 'oncology', label: 'Oncology' },
  { value: 'psychiatry', label: 'Psychiatry' },
];

interface HospitalOfficialDetailsProps {
  onSubmit: (data: {
    hospitalName: string;
    registrationNumber: string;
    location: string;
    typeOfHospital: string;
    specialties: string[];
    registrationCertificate: File | null;
  }) => void;
  onBack: () => void;
}

export default function HospitalOfficialDetails({ 
  onSubmit, 
  onBack 
}: HospitalOfficialDetailsProps) {
  const [formData, setFormData] = useState<HospitalOfficialDetailsFormData>({
    hospitalName: '',
    registrationNumber: '',
    location: '',
    typeOfHospital: '',
    specialties: [],
    registrationCertificate: undefined,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof HospitalOfficialDetailsFormData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof HospitalOfficialDetailsFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSpecialtiesChange = (specialties: string[]) => {
    setFormData((prev) => ({ ...prev, specialties }));
    if (errors.specialties) {
      setErrors((prev) => ({ ...prev, specialties: undefined }));
    }
  };

  const handleFileChange = (file: File | null) => {
    setFormData((prev) => ({
      ...prev,
      registrationCertificate: file || undefined,
    }));
    if (errors.registrationCertificate) {
      setErrors((prev) => ({ ...prev, registrationCertificate: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const validatedData = hospitalOfficialDetailsSchema.parse(formData);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Pass data to parent
      onSubmit({
        hospitalName: validatedData.hospitalName,
        registrationNumber: validatedData.registrationNumber,
        location: validatedData.location,
        typeOfHospital: validatedData.typeOfHospital,
        specialties: validatedData.specialties,
        registrationCertificate: validatedData.registrationCertificate || null,
      });
    } catch (error: unknown) {
     if (error instanceof ZodError<HospitalOfficialDetailsFormData>) {
        const formattedErrors: Partial<Record<keyof HospitalOfficialDetailsFormData, string>> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            const fieldName = err.path[0] as keyof HospitalOfficialDetailsFormData;
            formattedErrors[fieldName] = err.message;
          }
        });
        setErrors(formattedErrors);
      } else {
        // Handle other types of errors if needed
        console.error('An unexpected error occurred:', error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="w-full mx-auto max-w-xl flex flex-col justify-center items-center">
        <div className="bg-white rounded-2xl shadow-lg w-full p-8">
          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create account
            </h1>
            <p className="text-gray-600 text-sm">
              Official details required for setup
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Hospital Name */}
            <div>
              <Label htmlFor="hospitalName">Hospital Name</Label>
              <Input
                id="hospitalName"
                name="hospitalName"
                type="text"
                placeholder="Hospital Name"
                value={formData.hospitalName}
                onChange={handleChange}
                error={errors.hospitalName}
              />
            </div>

            {/* Registration Number */}
            <div>
              <Label htmlFor="registrationNumber">Registration number</Label>
              <Input
                id="registrationNumber"
                name="registrationNumber"
                type="text"
                placeholder="Type here"
                value={formData.registrationNumber}
                onChange={handleChange}
                error={errors.registrationNumber}
              />
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                type="text"
                placeholder="Type here"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
              />
            </div>

            {/* Type of Hospital */}
            <div>
              <Label htmlFor="typeOfHospital">Type of Hospital</Label>
              <Input
                id="typeOfHospital"
                name="typeOfHospital"
                type="text"
                placeholder="Public/Government"
                value={formData.typeOfHospital}
                onChange={handleChange}
                error={errors.typeOfHospital}
              />
            </div>

            {/* Specialties */}
            <div>
              <Label htmlFor="specialties">Specialties</Label>
              <Select
                options={SPECIALTY_OPTIONS}
                value={formData.specialties}
                onChange={handleSpecialtiesChange}
                placeholder="Select specialties"
                multiple={true}
                error={errors.specialties}
              />
            </div>

            {/* File Upload */}
            <FileUpload
              label="Hospital Registration/License Certificate"
              onChange={handleFileChange}
              value={formData.registrationCertificate}
              error={errors.registrationCertificate}
            />

            {/* Sign Up Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Sign up'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

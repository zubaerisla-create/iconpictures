'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { FileUpload } from './FileUpload';
import { useRouter } from 'next/navigation';

interface PharmacyOfficialDetailsProps {
  onSubmit: (data: {
    pharmacyName: string;
    licenseNumber: string;
    drugLicenseValidityDate: string;
    gstTaxId: string;
    registrationCertificate: File | null;
  }) => void;
  onBack: () => void;
}

export default function PharmacyOfficialDetails({ onSubmit, onBack }: PharmacyOfficialDetailsProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    pharmacyName: '',
    licenseNumber: '',
    drugLicenseValidityDate: '',
    gstTaxId: '',
  });
  const [registrationFile, setRegistrationFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      // Create a new object without the error for this field
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const handleFileUpload = (file: File | null) => {
    setRegistrationFile(file);
    if (errors.registrationCertificate) {
      // Create a new object without the registrationCertificate error
      const newErrors = { ...errors };
      delete newErrors.registrationCertificate;
      setErrors(newErrors);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const newErrors: Record<string, string> = {};
      if (!formData.pharmacyName.trim()) newErrors.pharmacyName = 'Pharmacy name is required';
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'License number is required';
      if (!formData.drugLicenseValidityDate) newErrors.drugLicenseValidityDate = 'Validity date is required';
      if (!formData.gstTaxId.trim()) newErrors.gstTaxId = 'GST/BIN/Tax ID is required';
      if (!registrationFile) newErrors.registrationCertificate = 'Registration certificate is required';

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsLoading(false);
        return;
      }

      onSubmit({
        ...formData,
        registrationCertificate: registrationFile,
      });
      localStorage.setItem('role', 'pharmacy-partner');
      const data = { ...formData, registrationCertificate: registrationFile };
      console.log('Pharmacy Official Details Submitted:', data);
      router.push('/auth/verification');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Official Details
          </h1>
          <p className="text-gray-600 text-sm">Step 2 of 2</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pharmacy Name */}
          <div>
            <Label htmlFor="pharmacyName">Pharmacy Name</Label>
            <Input
              id="pharmacyName"
              name="pharmacyName"
              type="text"
              placeholder="Enter pharmacy name"
              value={formData.pharmacyName}
              onChange={handleChange}
              error={errors.pharmacyName}
            />
          </div>

          {/* License Number */}
          <div>
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              name="licenseNumber"
              type="text"
              placeholder="Enter license number"
              value={formData.licenseNumber}
              onChange={handleChange}
              error={errors.licenseNumber}
            />
          </div>

          {/* Drug License Validity Date */}
          <div>
            <Label htmlFor="drugLicenseValidityDate">Drug License Validity Date</Label>
            <Input
              id="drugLicenseValidityDate"
              name="drugLicenseValidityDate"
              type="date"
              value={formData.drugLicenseValidityDate}
              onChange={handleChange}
              error={errors.drugLicenseValidityDate}
            />
          </div>

          {/* GST/BIN/Tax ID */}
          <div>
            <Label htmlFor="gstTaxId">GST/BIN/Tax ID</Label>
            <Input
              id="gstTaxId"
              name="gstTaxId"
              type="text"
              placeholder="Enter GST/BIN/Tax ID"
              value={formData.gstTaxId}
              onChange={handleChange}
              error={errors.gstTaxId}
            />
          </div>

          {/* Registration Certificate */}
          <div>
            <FileUpload
              label="Registration Certificate"
              onChange={handleFileUpload}
              value={registrationFile}
              accept="image/jpeg,image/jpg,image/png,.pdf"
            />
            {errors.registrationCertificate && (
              <p className="mt-1 text-xs text-red-500">{errors.registrationCertificate}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={onBack}
              disabled={isLoading}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading ? 'Signing up...' : 'Sign up'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

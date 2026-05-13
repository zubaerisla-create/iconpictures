'use client';

import { useState } from "react";
import { HospitalSignupFormData } from "@/lib/interface/hospital/hospital.interface";
import HospitalPartnerInfo from "./HospitalPartnerInfo";
import HospitalOfficialDetailsPage from "./HospitalOfficialDetailsPage";
import { useRouter } from "next/navigation";

export default function HospitalSignupPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState<1 | 2>(1);
    const [formData, setFormData] = useState<HospitalSignupFormData | null>(null);

    const handleStepOne = (data: HospitalSignupFormData) => {
        setFormData(data);
        setCurrentStep(2);
    };

    const handleStepTwo = (data: {
        hospitalName: string;
        registrationNumber: string;
        location: string;
        typeOfHospital: string;
        specialties: string[];
        registrationCertificate: File | null;
    }) => {
        if (formData) {
            console.log('=== Hospital Signup Complete ===');
            console.log('Step 1 - User Info:', formData);
            console.log('Step 2 - Official Details:', {
                hospitalName: data.hospitalName,
                registrationNumber: data.registrationNumber,
                location: data.location,
                typeOfHospital: data.typeOfHospital,
                specialties: data.specialties,
            });
            console.log('Registration Certificate:', data.registrationCertificate);
            if (data.registrationCertificate) {
                console.log('File Name:', data.registrationCertificate.name);
                console.log('File Size:', data.registrationCertificate.size);
                console.log('File Type:', data.registrationCertificate.type);
            }
            console.log('===================================');
            
            // Navigate to OTP or success page
            router.push('/auth/verification');
        }
    };

    const handleBack = () => {
        setCurrentStep(1);
    };

    return (
        <div className="min-h-screen flex items-center justify-center  px-4 py-8">
            {currentStep === 1 ? (
                <HospitalPartnerInfo onNext={handleStepOne} />
            ) : (
                <HospitalOfficialDetailsPage onSubmit={handleStepTwo} onBack={handleBack} />
            )}
        </div>
    );
}

'use client';

import { useState } from "react";
import PharmacyPartnerInfo from "./PharmacyPartnerInfo";
import PharmacyOfficialDetails from "./PharmacyOfficialDetails";
import { PharmacySignupFormData } from "@/lib/interface/pharmacy-official/pharmacy-offcial";

export default function PharmacySignupPage() {
    const [currentStep, setCurrentStep] = useState<1 | 2>(1);
    const [formData, setFormData] = useState<PharmacySignupFormData | null>(null);

    const handleStepOne = (data: PharmacySignupFormData) => {
        setFormData(data);
        setCurrentStep(2);
    };

    const handleStepTwo = (data: {
        pharmacyName: string;
        licenseNumber: string;
        drugLicenseValidityDate: string;
        gstTaxId: string;
        registrationCertificate: File | null;
    }) => {
        if (formData) {
            console.log('=== Pharmacy Signup Complete ===');
            console.log('Step 1 - User Info:', formData);
            console.log('Step 2 - Official Details:', {
                pharmacyName: data.pharmacyName,
                licenseNumber: data.licenseNumber,
                drugLicenseValidityDate: data.drugLicenseValidityDate,
                gstTaxId: data.gstTaxId,
            });
            console.log('Registration Certificate:', data.registrationCertificate);
            if (data.registrationCertificate) {
                console.log('File Name:', data.registrationCertificate.name);
                console.log('File Size:', data.registrationCertificate.size);
                console.log('File Type:', data.registrationCertificate.type);
            }
            console.log('==================================');
           
        }
    };

    const handleBack = () => {
        setCurrentStep(1);
    };

    return (
        <div className="min-h-screen flex items-center justify-center  px-4 py-8">
            {currentStep === 1 ? (
                <PharmacyPartnerInfo onNext={handleStepOne} />
            ) : (
                <PharmacyOfficialDetails onSubmit={handleStepTwo} onBack={handleBack} />
            )}
        </div>
    );
}

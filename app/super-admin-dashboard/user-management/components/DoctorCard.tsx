"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/card";
import { Upload, Settings, Award, Bed, FileText, CheckCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusinessTime } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import { useState, useRef } from 'react';

// Add the specific icon to the library
library.add(faBusinessTime);

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  mdcn: string;
  hospital: string;
  email: string;
  phone: string;
  avatarUrl: string;
  documents?: {
    nationalId?: {
      url?: string;
      uploaded: boolean;
      fileName?: string;
    };
    medicalLicense?: {
      url?: string;
      uploaded: boolean;
      fileName?: string;
    };
  };
};

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const [doctorState, setDoctorState] = useState<Doctor>({
    ...doctor,
    documents: {
      nationalId: {
        uploaded: false,
        fileName: '',
      },
      medicalLicense: {
        uploaded: false,
        fileName: '',
      },
      ...doctor.documents,
    },
  });

  const nationalIdFileInputRef = useRef<HTMLInputElement>(null);
  const medicalLicenseFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File, documentType: 'nationalId' | 'medicalLicense') => {
    try {
      // In a real application, you would upload to your backend here
      // For demo purposes, we'll simulate an upload
      console.log(`Uploading ${documentType} for doctor ${doctorState.name}`, file);
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDoctorState(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [documentType]: {
            uploaded: true,
            fileName: file.name,
            url: URL.createObjectURL(file), // Create a local URL for preview
          },
        },
      }));
      
      return true;
    } catch (error) {
      console.error(`Error uploading ${documentType}:`, error);
      return false;
    }
  };

  const handleDownload = (documentType: 'nationalId' | 'medicalLicense') => {
    const doc = doctorState.documents?.[documentType];
    
    if (doc?.url) {
      // Create a temporary link element for download
      const link = document.createElement('a');
      link.href = doc.url;
      link.download = doc.fileName || `${documentType}_${doctorState.name}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleFileSelect = (documentType: 'nationalId' | 'medicalLicense') => {
    if (documentType === 'nationalId') {
      nationalIdFileInputRef.current?.click();
    } else {
      medicalLicenseFileInputRef.current?.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, documentType: 'nationalId' | 'medicalLicense') => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileUpload(file, documentType);
    }
    // Reset input so the same file can be selected again
    event.target.value = '';
  };

  return (
    <Card className="w-full mx-auto p-2 xs:p-3 sm:p-4 md:p-5 lg:p-6 mb-3 xs:mb-4 sm:mb-5 md:mb-6">
      <div className="flex flex-col border-sm border rounded-xl lg:flex-row items-start lg:items-center justify-between gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8 p-3 xs:p-4 sm:p-5 md:p-6 lg:p-4">
        
        {/* Left side - Doctor info */}
        <div className="flex flex-col items-center md:flex-row md:items-center gap-3 xs:gap-4 sm:gap-5 md:gap-6 w-full lg:w-auto">
          
          {/* Doctor details */}
          <div className="md:space-y-1.5 w-full">

            {/* Avatar section */}
            <div className="flex-shrink-0 lg:justify-start flex justify-center">
              <Avatar className="h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24">
                <AvatarImage src={doctorState.avatarUrl} alt={doctorState.name} />
                <AvatarFallback>
                  {doctorState.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Name */}
            <div>
              <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold pt-0.5 text-black text-center md:text-left">
                {doctorState.name}
              </h3>
            </div>

            {/* Specialty and Experience badges */}
            <div className="flex flex-wrap gap-1 xs:gap-2 sm:gap-3 justify-center md:justify-start mt-1 xs:mt-2">
              <p className="text-white bg-[#37B7AC] rounded-xl xs:rounded-2xl text-center text-xs xs:text-sm sm:text-base px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2">
                {doctorState.specialty}
              </p>
              <div className="bg-[#0A7FCE] rounded-xl xs:rounded-2xl gap-1 xs:gap-1.5 sm:gap-2 text-center items-center flex px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2">
                <FontAwesomeIcon icon={faBusinessTime} className="text-white text-xs xs:text-sm sm:text-base" />
                <p className="text-xs xs:text-sm sm:text-base text-white">
                  {doctorState.experience} Year{doctorState.experience > 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {/* Additional info */}
            <div className="space-y-1 xs:space-y-2 mt-2 xs:mt-3 text-xs xs:text-sm sm:text-base text-gray-600">
              <div className="flex gap-1 xs:gap-2 items-center justify-center md:justify-start">
                <Award className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <p className="break-words text-center md:text-left">MD CN: {doctorState.mdcn}</p>
              </div>
              <div className="flex gap-1 xs:gap-2 items-center justify-center md:justify-start">
                <Bed className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <p className="break-words text-center md:text-left">{doctorState.hospital}</p>
              </div>
              <p className="break-words text-sm xs:text-base sm:text-lg text-black text-center md:text-left">
                {doctorState.email} • {doctorState.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Vertical divider - Only show on larger screens */}
        <div className="hidden lg:block bg-[#D4D4D4] rounded w-0.5 h-40 lg:h-48 xl:h-48 mx-2 lg:mx-4 xl:mx-6"></div>

        {/* Right side - Action buttons */}
        <div className="w-full lg:w-auto mt-4 xs:mt-5 sm:mt-6 lg:mt-0">
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 2xl:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-3 xl:gap-4 2xl:gap-6 w-full">
            
            {/* Hidden file inputs */}
            <input
              type="file"
              ref={nationalIdFileInputRef}
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) => handleFileChange(e, 'nationalId')}
            />
            <input
              type="file"
              ref={medicalLicenseFileInputRef}
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) => handleFileChange(e, 'medicalLicense')}
            />
            
            {/* National ID Button */}
            <div className="flex flex-col gap-1 xs:gap-1.5">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  if (doctorState.documents?.nationalId?.uploaded) {
                    handleDownload('nationalId');
                  } else {
                    handleFileSelect('nationalId');
                  }
                }}
                className="flex rounded-sm border-black items-center w-full h-10 xs:h-11 sm:h-12 md:h-14 lg:h-10 xl:h-12 2xl:h-14 px-2 xs:px-3 sm:px-4 gap-1 xs:gap-2 justify-center text-xs xs:text-sm sm:text-base md:text-lg"
              >
                {doctorState.documents?.nationalId?.uploaded ? (
                  <CheckCircle className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-green-500" />
                ) : (
                  <Upload className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                )}
                <span className="truncate">
                  <span className="hidden xs:inline">National ID</span>
                  <span className="xs:hidden">NID</span>
                </span>
              </Button>
              {doctorState.documents?.nationalId?.fileName && (
                <p className="text-[10px] xs:text-xs sm:text-sm text-gray-500 text-center truncate px-1">
                  {doctorState.documents.nationalId.fileName}
                </p>
              )}
            </div>
            
            {/* Medical License Button */}
            <div className="flex flex-col gap-1 xs:gap-1.5">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  if (doctorState.documents?.medicalLicense?.uploaded) {
                    handleDownload('medicalLicense');
                  } else {
                    handleFileSelect('medicalLicense');
                  }
                }}
                className="flex rounded-sm border-black items-center w-full h-10 xs:h-11 sm:h-12 md:h-14 lg:h-10 xl:h-12 2xl:h-14 px-2 xs:px-3 sm:px-4 gap-1 xs:gap-2 justify-center text-xs xs:text-sm sm:text-base md:text-lg"
              >
                {doctorState.documents?.medicalLicense?.uploaded ? (
                  <CheckCircle className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-green-500" />
                ) : (
                  <Upload className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                )}
                <span className="truncate">
                  <span className="hidden sm:inline">Medical License</span>
                  <span className="sm:hidden xs:inline">License</span>
                  <span className="xs:hidden">ML</span>
                </span>
              </Button>
              {doctorState.documents?.medicalLicense?.fileName && (
                <p className="text-[10px] xs:text-xs sm:text-sm text-gray-500 text-center truncate px-1">
                  {doctorState.documents.medicalLicense.fileName}
                </p>
              )}
            </div>

            {/* Manage Button with Dialog */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="flex cursor-pointer rounded-sm border-black items-center w-full h-10 xs:h-11 sm:h-12 md:h-14 lg:h-10 xl:h-12 2xl:h-14 px-2 xs:px-3 sm:px-4 gap-1 xs:gap-2 justify-center text-xs xs:text-sm sm:text-base md:text-lg"
                >
                  <Settings className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="truncate">Manage</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="w-[95vw] max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-base xs:text-lg sm:text-xl md:text-2xl">Manage Doctor</AlertDialogTitle>
                  <AlertDialogDescription className="text-sm xs:text-base sm:text-lg md:text-xl">
                    Are you sure you want to approve this doctor: <strong className="font-semibold">{doctorState.name}</strong>?
                    
                    {/* Show document status in the dialog */}
                    <div className="mt-3 xs:mt-4 space-y-2 xs:space-y-3">
                      <div className="flex items-center gap-1 xs:gap-2">
                        {doctorState.documents?.nationalId?.uploaded ? (
                          <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-green-500" />
                        ) : (
                          <FileText className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-gray-400" />
                        )}
                        <span className="text-xs xs:text-sm sm:text-base">
                          National ID: {doctorState.documents?.nationalId?.uploaded ? 'Uploaded' : 'Not Uploaded'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 xs:gap-2">
                        {doctorState.documents?.medicalLicense?.uploaded ? (
                          <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-green-500" />
                        ) : (
                          <FileText className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-gray-400" />
                        )}
                        <span className="text-xs xs:text-sm sm:text-base">
                          Medical License: {doctorState.documents?.medicalLicense?.uploaded ? 'Uploaded' : 'Not Uploaded'}
                        </span>
                      </div>
                    </div>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex flex-col sm:flex-row gap-2 xs:gap-3 mt-3 xs:mt-4">
                  <AlertDialogCancel className="w-full sm:w-auto text-xs xs:text-sm sm:text-base px-4 py-2 xs:px-5 xs:py-2.5">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    className="w-full sm:w-auto text-xs xs:text-sm sm:text-base px-4 py-2 xs:px-5 xs:py-2.5"
                    onClick={() => {
                      console.log("Approved doctor:", doctorState.id, doctorState.name);
                      // You can add your approval logic here
                    }}
                    disabled={!doctorState.documents?.nationalId?.uploaded || !doctorState.documents?.medicalLicense?.uploaded}
                  >
                    Accept
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </Card>
  );
}

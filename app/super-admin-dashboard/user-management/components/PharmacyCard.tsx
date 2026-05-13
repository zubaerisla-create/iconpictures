"use client";


import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/card";
import { Upload, Settings, Phone, Mail, Award, Syringe } from "lucide-react";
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

type Pharmacy = {
  id: number;
  name: string;
  gstBin: string;
  drugLicenseValidity: string;
  email: string;
  phone: string;
  avatarUrl: string;
};

export function PharmacyCard({ pharmacy }: { pharmacy: Pharmacy }) {
  return (
    <Card className="w-full mx-auto p-2 xs:p-3 sm:p-4 md:p-5 lg:p-6 mb-3 xs:mb-4 sm:mb-5 md:mb-6">
      <div className="flex flex-col border-sm border rounded-xl lg:flex-row items-start lg:items-center justify-between gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8 p-3 xs:p-4 sm:p-5 md:p-6 lg:p-4">
       
       {/* left side - Pharmacy info */}
        <div className="flex flex-col items-center md:flex-row md:items-center gap-3 xs:gap-4 sm:gap-5 md:gap-6 w-full lg:w-auto">

          <div className="space-y-2 xs:space-y-3 w-full sm:w-auto">
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-center md:text-left">
              {pharmacy.name}
            </h3>

            <div className="space-y-1 xs:space-y-2 text-xs xs:text-sm sm:text-base text-gray-600">
              <p className="break-words flex items-center gap-1 xs:gap-2 justify-center md:justify-start">
                <Award className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium">GST/BIN/Tax ID:</span> {pharmacy.gstBin}
              </p>
              <p className="break-words flex items-center gap-1 xs:gap-2 justify-center md:justify-start">
                <Syringe className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 flex-shrink-0" />
                <span className="font-medium">Drug License validity:</span> {pharmacy.drugLicenseValidity}
              </p>
              <div className="flex flex-col xs:flex-row xs:flex-wrap gap-1 xs:gap-2 sm:gap-3 md:gap-4 justify-center md:justify-start">
                <p className="flex items-center gap-1 xs:gap-2 justify-center md:justify-start">
                  <Mail className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="break-words text-xs xs:text-sm sm:text-base">{pharmacy.email}</span>
                </p>
                <p className="flex items-center gap-1 xs:gap-2 justify-center md:justify-start">
                  <Phone className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="break-words text-xs xs:text-sm sm:text-base">{pharmacy.phone}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical divider - Only show on larger screens */}
        <div className="hidden lg:block bg-[#D4D4D4] rounded w-0.5 h-32 xs:h-36 sm:h-40 md:h-44 lg:h-48 mx-2 lg:mx-4 xl:mx-6"></div>

        {/* right side - Action buttons */}
        <div className="w-full lg:w-auto mt-4 xs:mt-5 sm:mt-6 lg:mt-0">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-3 xl:gap-4 2xl:gap-6 w-full">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex rounded-sm cursor-pointer border-black items-center w-full h-10 xs:h-11 sm:h-12 md:h-14 lg:h-10 xl:h-12 2xl:h-14 px-2 xs:px-3 sm:px-4 gap-1 xs:gap-2 justify-center text-xs xs:text-sm sm:text-base md:text-lg"
            >
              <Upload className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="truncate">
                <span className="hidden sm:inline">License Certificate</span>
                <span className="sm:hidden xs:inline">License Cert</span>
                <span className="xs:hidden">Cert</span>
              </span>
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex rounded-sm cursor-pointer border-black items-center w-full h-10 xs:h-11 sm:h-12 md:h-14 lg:h-10 xl:h-12 2xl:h-14 px-2 xs:px-3 sm:px-4 gap-1 xs:gap-2 justify-center text-xs xs:text-sm sm:text-base md:text-lg"
                >
                  <Settings className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="truncate">Manage</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="w-[95vw] max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-base xs:text-lg sm:text-xl md:text-2xl">
                    Manage Pharmacy
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-sm xs:text-base sm:text-lg md:text-xl">
                    Are you sure you want to approve this Pharmacy: <strong className="font-semibold">{pharmacy.name}</strong>?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex flex-col sm:flex-row gap-2 xs:gap-3 mt-3 xs:mt-4">
                  <AlertDialogCancel className="w-full sm:w-auto text-xs xs:text-sm sm:text-base px-4 py-2 xs:px-5 xs:py-2.5">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    className="w-full sm:w-auto text-xs xs:text-sm sm:text-base px-4 py-2 xs:px-5 xs:py-2.5"
                    onClick={() => {
                      console.log("Approved pharmacy:", pharmacy.id, pharmacy.name);
                    }}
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

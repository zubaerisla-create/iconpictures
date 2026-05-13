import { DoctorCard } from '@/app/super-admin-dashboard/user-management/components/DoctorCard';
import DashboardHeader from '../overview/DashboardHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PharmacyCard } from '@/app/super-admin-dashboard/user-management/components/PharmacyCard';
import { DiagnosticCard } from '@/app/super-admin-dashboard/user-management/components/DiagnosticCard';
import { HospitalCard } from '@/app/super-admin-dashboard/user-management/components/HospitalCard';


// Define the Hospital type to match the component's expectation
type Hospital = {
  id: number;
  name: string;
  type: string;
  location: string;
  registration: string;
  hospitalType: string;
  avatarUrl: string;
};

// Mock data (replace with real API fetch later)
const doctors = [
  {
    id: 1,
    name: "Rahim Ahmed",
    specialty: "Cardiologist",
    experience: 8,
    mdcn: "21457845",
    hospital: "Dhaka National Hospital",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://media.gettyimages.com/id/2031981347/photo/close-up-professional-profile-confident-gaze-of-black-male-doctor.jpg?s=612x612&w=gi&k=20&c=U5UGA9kh_oNZ-zW465oLM_jEuNIG5boszQDnsW_dHJs=",
  },
  {
    id: 2,
    name: "Rahim Ahmed",
    specialty: "Cardiologist",
    experience: 8,
    mdcn: "21457845",
    hospital: "Dhaka National Hospital",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://www.shutterstock.com/image-photo/studio-portrait-young-medical-professional-600nw-2417808557.jpg",
  },
  {
    id: 3,
    name: "Rahim Ahmed",
    specialty: "Cardiologist",
    experience: 8,
    mdcn: "21457845",
    hospital: "Dhaka National Hospital",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://www.shutterstock.com/image-photo/passionate-helping-patients-headshot-portrait-260nw-2575919861.jpg",
  },
  {
    id: 4,
    name: "Saiful Ahmed",
    specialty: "Cardiologist",
    experience: 8,
    mdcn: "21457845",
    hospital: "Dhaka National Hospital",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://www.shutterstock.com/image-photo/passionate-helping-patients-headshot-portrait-260nw-2575919861.jpg",
  },
  {
    id: 5,
    name: "Rahim Ahmed",
    specialty: "Cardiologist",
    experience: 8,
    mdcn: "21457845",
    hospital: "Dhaka National Hospital",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://www.shutterstock.com/image-photo/passionate-helping-patients-headshot-portrait-260nw-2575919861.jpg",
  },
];

const pharmacies = [
  {
    id: 1,
    name: "Chailau Pharmacy",
    gstBin: "214457845",
    drugLicenseValidity: "21/12/2027",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://www.tbsnews.net/sites/default/files/styles/big_3/public/images/2023/03/28/daawai_18.jpg",
  },
  {
    id: 2,
    name: "Rahim Pharmacy",
    gstBin: "214457845",
    drugLicenseValidity: "21/12/2027",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://media.gettyimages.com/id/1306581465/photo/checkout-counters-against-shelves-with-medicines-at-pharmacy.jpg?s=612x612&w=gi&k=20&c=rd9CbRVVypfU0J-lN80MLu6R_wIYPLQGS58MFDrn0xc=",
  },
  {
    id: 3,
    name: "Rahim Pharmacy",
    gstBin: "214457845",
    drugLicenseValidity: "21/12/2027",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://ishatechadvertisingbd.com/wp-content/uploads/2025/09/pharmacy-sign-board-design-in-bangladesh.jpeg",
  },
  {
    id: 4,
    name: "Rahim Pharmacy",
    gstBin: "214457845",
    drugLicenseValidity: "21/12/2027",
    email: "rahim@example.com",
    phone: "+8801253685412",
    avatarUrl: "https://ledsignbd.com/wp-content/uploads/2024/11/LED-Sign-Board-3D-Acrylic-LED-Letter-in-BD-4-100.jpg",
  },
];

// Mock data - replace with real API later
const diagnostics = [
  {
    id: 1,
    name: "Dhaka Diagnostic Limited",
    specialty: "Microbiology",
    registration: "214457845",
    services: "Blood Tests, Urine, Hormonal",
    avatarUrl: "https://www.interioracebd.com/images/diagnostics-center-interior-design-service.jpg",
  },
  {
    id: 2,
    name: "Narsingdi Diagnostic Limited",
    specialty: "Microbiology",
    registration: "214457845",
    services: "Blood Tests, Urine, Hormonal",
    avatarUrl: "https://thumbs.dreamstime.com/b/modern-clinical-laboratory-interior-test-tubes-microscope-medical-diagnostic-equipment-white-countertops-concept-374948945.jpg",
  },
  {
    id: 3,
    name: "Bogura Diagnostic Limited",
    specialty: "Microbiology",
    registration: "214457845",
    services: "Blood Tests, Urine, Hormonal",
    avatarUrl: "https://www.smergers.com/media/businessphoto/36562-1571018987-31d04f3c-7332-47b2-b417-6f45642300de.jpg",
  },
  {
    id: 4,
    name: "Chattogram Diagnostic Limited",
    specialty: "Microbiology",
    registration: "214457845",
    services: "Blood Tests, Urine, Hormonal",
    avatarUrl: "https://thumbs.dreamstime.com/b/sleek-modern-medical-laboratory-featuring-glass-walls-advanced-diagnostic-equipment-glowing-monitors-futuristic-351016188.jpg",
  },
];

// Mock data - replace with real API later
const hospitals: Hospital[] = [
  {
    id: 1,
    name: "Dhaka Central Hospital",
    type: "General hospital, Dhaka, Mohakhali",
    location: "Dhaka, Mohakhali",
    registration: "214457845",
    hospitalType: "Clinic",
    avatarUrl: "https://vf-org-media.s3.us-east-2.amazonaws.com/AAcXr8rOzB4ipiX1wUTiR_dugYTFfFlfyaPRtcCady8UD-l38lJOCZAh04CDxlNvQbbpI4iY61klmss1_yQILxeZtSgCrXDfiJtjelk=s1600-w1600",
  },
  {
    id: 2,
    name: "Dhaka Central Hospital",
    type: "General hospital, Dhaka, Mohakhali",
    location: "Dhaka, Mohakhali",
    registration: "214457845",
    hospitalType: "Clinic",
    avatarUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMtladtgmGMMKYR0rYwFWkhXCkPOC-7jdZxxc5tl6rKYfO3vB-A7kXTksbVjyia0158YBxxR2-2xNm-EF7u7-e0kBKorjFCoOG6n0c26dsWBEmxZg1VZhDDDwC7Yf_h-JI6KMqkqQZmu4/w640-h336/Hospital+and+Clinic+Dhaka.jpg",
  },
  {
    id: 3,
    name: "Dhaka Central Hospital",
    type: "General hospital, Dhaka, Mohakhali",
    location: "Dhaka, Mohakhali",
    registration: "214457845",
    hospitalType: "Clinic",
    avatarUrl: "https://www.primeassetdl.com/uploads/blog/7039d82ca7fb519123a411533bb46999.jpg",
  },
  {
    id: 4,
    name: "Dhaka Central Hospital",
    type: "General hospital, Dhaka, Mohakhali",
    location: "Dhaka, Mohakhali",
    registration: "214457845",
    hospitalType: "Clinic",
    avatarUrl: "https://www.designboom.com/wp-content/uploads/2022/01/bangladesh-hospital-wins-ribas-worlds-best-new-building-prize-designboom-01.jpg",
  },
];

export default function EmployersPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
        <DashboardHeader />
        
        <div className="w-full ">
          <div className="py-6 md:py-8  ">
            <Tabs defaultValue="doctors" className="w-full">
              <TabsList className="grid  w-full grid-cols-2 sm:grid-cols-4 mb-6 md:mb-8 gap-1 sm:gap-2 mx-auto bg-white h-16  p-1 rounded-lg shadow-sm">
                <TabsTrigger 
                  value="doctors" 
                  className="text-xs sm:text-sm cursor-pointer md:text-base px-2 py-2 sm:px-3 sm:py-2 data-[state=active]:bg-[#FF7C04] data-[state=active]:text-white truncate  data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-[8px]"
                >
                  Manage Doctor ({doctors.length})
                </TabsTrigger>
                <TabsTrigger 
                  value="pharmacy" 
                  className="text-xs cursor-pointer sm:text-sm md:text-base px-2 py-2 sm:px-3 sm:py-2 data-[state=active]:bg-[#FF7C04] data-[state=active]:text-white truncate  data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-[8px]"
                >
                  Manage Pharmacy ({pharmacies.length})
                </TabsTrigger>
                <TabsTrigger 
                  value="diagnostic" 
                  className="text-xs cursor-pointer sm:text-sm md:text-base px-2 py-2 sm:px-3 sm:py-2 data-[state=active]:bg-[#FF7C04] data-[state=active]:text-white truncate  data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-[8px]"
                >
                  Manage Diagnostic ({diagnostics.length})
                </TabsTrigger>
                <TabsTrigger 
                  value="hospital" 
                  className="text-xs cursor-pointer sm:text-sm md:text-base px-2 py-2 sm:px-3 sm:py-2 data-[state=active]:bg-[#FF7C04] data-[state=active]:text-white truncate  data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-[8px]"
                >
                  Manage Hospital ({hospitals.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="doctors" className="mt-4 md:mt-6">
                <div className="space-y-3 sm:space-y-4">
                  {doctors.map((doctor) => (
                    <DoctorCard key={doctor.id} doctor={doctor} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="pharmacy" className="mt-4 md:mt-6">
                <div className="space-y-3 sm:space-y-4">
                  {pharmacies.map((pharmacy) => (
                    <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="diagnostic" className="mt-4 md:mt-6">
                <div className="space-y-3 sm:space-y-4">
                  {diagnostics.map((diagnostic) => (
                    <DiagnosticCard key={diagnostic.id} diagnostic={diagnostic} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="hospital" className="mt-4 md:mt-6">
                <div className="space-y-3 sm:space-y-4">
                  {hospitals.map((hospital) => (
                    <HospitalCard key={hospital.id} hospital={hospital} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

// app/page.tsx  (or app/doctor/dashboard/page.tsx)
import { BadgeIcon, Balloon, BellIcon, CalendarDays, DollarSign, MessageSquare, Star, StarIcon, User, UserPen, Users } from "lucide-react";
import BannerImage from '@/public/images/bannerImage.png';
import BanneIcon from '@/public/images/bannericon.png';
import Image from "next/image";
import StatCard from "./Overview/OverviewCard";
import AppointmentCard from "./AppointmentCard/AppointmentCard";
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50/50">

      <header className="py-7 w-full items-center sticky top-0 backdrop-blur-3xl z-50   flex flex-row" >
        <div className="  bg-green-200  p-1 rounded-full ml-auto mx-5 flex flex-row justify-end w-fit ">
          <p className="text-sm font-medium text-green-500 px-2">Online</p>
          <p className="h-5 w-5 bg-green-700 rounded-full" ></p>
        </div>
        <BellIcon />
      </header>



    <div className="relative mx-4 px-8 py-8 text-white rounded-2xl overflow-hidden shadow border-white">
  <div className="relative z-10">
    <div className="grid grid-cols-2 md:items-center justify-between gap-6">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col gap-4">
          {/* Icon with bounce animation */}
          <div className="animate-bounce-slow">
            <Image 
              src={BanneIcon} 
              alt="Banner Icon" 
              width={80} 
              height={80} 
              className="object-cover transform transition-all duration-500 hover:scale-110 hover:rotate-6" 
            />
          </div>
          
          {/* Text with fade-in animation */}
          <h1 className="text-2xl text-blue-900 md:text-3xl font-bold animate-fade-in-up">
            Good Morning
          </h1>
          
          <p className="text-xl text-[#3D9C19] md:text-2xl mt-1 animate-fade-in-up animation-delay-200">
            Mr. Aligato
          </p>
          
          <p className="text-black/40 animate-fade-in-up animation-delay-400">
            How are you feeling today?
          </p>
        </div>
        
        {/* Pending Registration Card with hover effects */}
        <div className="flex w-fit flex-row items-center gap-4 border border-[#3D9C19] p-6 rounded-xl justify-center
                        transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-2
                        animate-fade-in-up animation-delay-600 group cursor-pointer
                        hover:border-[#2d7a13] hover:bg-green-50/30">
          <div className="flex flex-col gap-2">
            <div className="flex items-center flex-row gap-2">
              <p className="text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[#2d7a13]">
                Pending Registration
              </p>
              {/* Star with rotation animation */}
              <div className="animate-pulse">
                <StarIcon 
                  size={18} 
                  color="#D56D10" 
                  className="transform transition-all duration-500 group-hover:rotate-180 group-hover:scale-125" 
                />
              </div>
            </div>
            <p className="text-black/45 transition-colors duration-300 group-hover:text-black/60">
              Please complete <br /> your Profile to start Consultation
            </p>
          </div>
          
          <div>
            {/* Button with hover animation */}
            <button className="border flex gap-2 mt-2 flex-row items-center text-[#D56D10] px-2 py-1 rounded
                               transform transition-all duration-300 
                               hover:bg-[#D56D10] hover:text-white hover:scale-110 hover:shadow-lg
                               active:scale-95">
              <UserPen className="transform transition-transform duration-300 group-hover:rotate-12" />
              Add Your Details
            </button>
          </div>
        </div>
      </div>

      {/* Doctor Image with float animation */}
      <div className="flex flex-row justify-center items-center">
        <div className="animate-float">
          <Image 
            src={BannerImage} 
            alt="Doctor" 
            width={400} 
            height={400} 
            className="object-cover transform transition-all duration-500 hover:scale-110" 
          />
        </div>
      </div>
    </div>
  </div>
</div>


 


      {/* Stats Overview */}
      <p className="font-bold px-4 mt-8 md:px-8 lg:px-12 py-2" >Overview</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4  md:px-8 lg:px-12">
        <StatCard icon={<Users className="w-6 h-6" />} label="Patients" value="120" />
        <StatCard icon={<CalendarDays className="w-6 h-6" />} label="Appointment" value="8" />
        <StatCard
          icon={<Star className="w-6 h-6" />}
          label="Ratings"
          value="4.3"
          subValue="4.3"
          colored
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Earning"
          value="$1290"
          colored
        />
      </div>

      {/* Today's Appointments */}
      <div className="mt-10 px-4 md:px-8 lg:px-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Today's Appointment</h2>
          <button className="text-teal-600 hover:text-teal-800 font-medium text-sm flex items-center gap-1">
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AppointmentCard
            name="David"
            type="Urgent"
            reason="Regular Checkup"
            time="10:00 AM"
            age="15 years old"
            gender="female" // for avatar styling
            callType="Audio Call"
          />

          <AppointmentCard
            name="John"
            type="General"
            reason="Fever"
            time="10:00 AM"
            age="55 years old"
            gender="male"
            callType="Video Call"
          />

          {/* Add more cards as needed */}
        </div>
      </div>

      {/* This Week Summary */}
      <div className="mt-10 px-4 md:px-8 lg:px-12 pb-12">
        <h2 className="text-xl font-bold text-gray-800 mb-4">This Week</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <WeekCard icon={<MessageSquare />} label="Consultations" value="5 Patients" />
          <WeekCard icon={<Star />} label="Ratings" value="5.00" colored />
          <WeekCard icon={<DollarSign />} label="Earnings" value="$120" colored />
        </div>
      </div>
    </div>
  );
}




function WeekCard({
  icon,
  label,
  value,
  colored = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  colored?: boolean;
}) {
  return (
    <div className="bg-orange-100/20 flex flex-col items-start  rounded-xl p-6 shadow-sm border border-orange-400 text-center hover:shadow-md transition-shadow">
      <div
        className={` w-14 h-14  rounded-full flex items-center justify-center mb-4 ${colored ? "bg-teal-100 text-teal-600" : "bg-gray-100 text-gray-600"
          }`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}
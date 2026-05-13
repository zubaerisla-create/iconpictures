"use client"
import { BadgeIcon, Balloon, BellIcon, CalendarDays, CheckCircle, DollarSign, MessageSquare, Star, StarIcon, User, UserPen, Users } from "lucide-react";
import BannerImage from '@/public/images/bannerImage.png';
import logo from '@/public/logo.png';
import Image from "next/image";
import StatCard from "./Overview/OverviewCard";
import AppointmentCard from "./AppointmentCard/AppointmentCard";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store/store";
import { useGetDoctorProfileQuery } from "@/lib/store/slices/doctorApiSlice";
import { useEffect, useState, useMemo } from "react";

export default function Home() {
  const router = useRouter();
  
  // Get user from Redux store
  const user = useSelector((state: RootState) => state.auth.user);
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  
  // Fetch doctor profile to check if profile is complete
  const { data: profileData, isLoading: isLoadingProfile } = useGetDoctorProfileQuery(undefined, {
    skip: !accessToken, // Skip if no access token
  });
  
  // Use useMemo instead of useState + useEffect to avoid cascading renders
  const isProfileComplete = useMemo(() => {
    return profileData?.is_profile_info_complete || false;
  }, [profileData]);
  
  // Extract first name or full name
  const getDisplayName = () => {
    if (!user) return "Guest";
    
    // If you have full_name in user object
    if (user.full_name) {
      // Get first name only (split by space and take first part)
      const firstName = user.full_name.split(' ')[0];
      return firstName;
    }
    
    // Fallback to email username part
    if (user.email) {
      return user.email.split('@')[0];
    }
    
    return "Doctor";
  };

  // Show loading state while fetching profile
  if (isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Fixed Header with proper z-index and padding */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-4 lg:px-8 lg:py-7">
          {/* Left side - Empty on small screens, content on large screens if needed */}
          <div className="lg:hidden"></div>
          
          {/* Right side - Status and Bell */}
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-2 bg-green-100/80 px-3 py-1.5 rounded-full">
              <p className="text-sm font-medium text-green-600">Online</p>
              <div className="h-2 w-2 bg-green-600 rounded-full"></div>
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <BellIcon size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative mx-4 px-4 py-8 text-white rounded-2xl overflow-hidden shadow border-white md:mx-8 lg:mx-12">
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-col gap-4">
                {/* Icon with bounce animation */}
                <div className="animate-bounce-slow">
                  <Image 
                    src={logo} 
                    alt="logo Icon" 
                    width={100} 
                    height={100} 
                    className="object-cover transform transition-all duration-500 hover:scale-110 hover:rotate-6" 
                  />
                </div>
                
                {/* Text with fade-in animation */}
                <h1 className="text-2xl text-blue-900 md:text-3xl font-bold animate-fade-in-up">
                  Good Morning
                </h1>
                
                <p className="text-xl text-[#3D9C19] md:text-2xl mt-1 animate-fade-in-up animation-delay-200">
                  {getDisplayName()}
                </p>
                
                <p className="text-black/40 animate-fade-in-up animation-delay-400">
                  How are you feeling today?
                </p>
              </div>
              
              {/* Profile Status Card - Conditional rendering based on is_profile_info_complete */}
              {isProfileComplete ? (
                // Profile Complete Card
                <div className="flex w-full flex-col sm:flex-row items-start sm:items-center gap-4 border border-green-500 p-4 sm:p-6 rounded-xl justify-between
                              transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
                              animate-fade-in-up animation-delay-600 group cursor-pointer
                              hover:border-green-600 hover:bg-green-50/30 mt-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center flex-row gap-2">
                      <p className="text-lg sm:text-xl font-semibold text-black transition-colors duration-300 group-hover:text-green-600">
                        Profile Completed
                      </p>
                      <div className="animate-bounce">
                        <CheckCircle 
                          size={20} 
                          color="#10B981" 
                          className="transform transition-all duration-500 group-hover:scale-125" 
                        />
                      </div>
                    </div>
                    <p className="text-black/45 transition-colors duration-300 group-hover:text-black/60 text-sm sm:text-base">
                      Your profile is complete. You can now start consultations.
                    </p>
                  </div>
                  
                  <div className="w-full sm:w-auto mt-2 sm:mt-0">
                    <button 
                      onClick={()=>router.push("/doctor/custom-feature/edit-profile")} 
                      className="border-2 border-green-500 flex gap-2 w-full sm:w-auto justify-center flex-row items-center text-green-600 px-4 py-2 rounded
                                 transform transition-all duration-300 
                                 hover:bg-green-500 hover:text-white hover:shadow-lg
                                 active:scale-95 text-sm sm:text-base"
                    >
                      <UserPen className="transform transition-transform duration-300 group-hover:rotate-12" size={18} />
                      Edit Profile
                    </button>
                  </div>
                </div>
              ) : (
                // Pending Registration Card (shown when profile is not complete)
                <div className="flex w-full flex-col sm:flex-row items-start sm:items-center gap-4 border border-[#3D9C19] p-4 sm:p-6 rounded-xl justify-between
                              transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
                              animate-fade-in-up animation-delay-600 group cursor-pointer
                              hover:border-[#2d7a13] hover:bg-green-50/30 mt-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center flex-row gap-2">
                      <p className="text-lg sm:text-xl font-semibold text-black transition-colors duration-300 group-hover:text-[#2d7a13]">
                        Pending Registration
                      </p>
                      <div className="animate-pulse">
                        <StarIcon 
                          size={18} 
                          color="#D56D10" 
                          className="transform transition-all duration-500 group-hover:rotate-180 group-hover:scale-125" 
                        />
                      </div>
                    </div>
                    <p className="text-black/45 transition-colors duration-300 group-hover:text-black/60 text-sm sm:text-base">
                      Please complete your Profile to start Consultation
                    </p>
                  </div>
                  
                  <div className="w-full sm:w-auto mt-2 sm:mt-0">
                    <button 
                      onClick={()=>router.push("/doctor/custom-feature/edit-profile")} 
                      className="border flex gap-2 w-full sm:w-auto justify-center flex-row items-center text-[#D56D10] px-4 py-2 rounded
                                 transform transition-all duration-300 
                                 hover:bg-[#D56D10] hover:text-white hover:shadow-lg
                                 active:scale-95 text-sm sm:text-base"
                    >
                      <UserPen className="transform transition-transform duration-300 group-hover:rotate-12" size={18} />
                      Add Your Details
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Doctor Image */}
            <div className="flex flex-row justify-center items-center mt-6 md:mt-0">
              <div className="animate-float">
                <Image 
                  src={BannerImage} 
                  alt="Doctor" 
                  width={400} 
                  height={400} 
                  className="object-cover w-full max-w-[300px] md:max-w-[400px] transform transition-all duration-500 hover:scale-110" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <p className="font-bold px-4 mt-8 md:px-8 lg:px-12 py-2">Overview</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 md:px-8 lg:px-12">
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
          <h2 className="text-xl font-bold text-gray-800">Today Appointment</h2>
          <button className="text-teal-600 hover:text-teal-800 font-medium text-sm flex items-center gap-1">
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AppointmentCard
            name="David"
            type="Urgent"
            reason="Regular Checkup"
            time="10:00 AM"
            age="15 years old"
            gender="female"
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
    <div className="bg-orange-100/20 flex flex-col items-start rounded-xl p-6 shadow-sm border border-orange-400 text-center hover:shadow-md transition-shadow">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${colored ? "bg-teal-100 text-teal-600" : "bg-gray-100 text-gray-600"
          }`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

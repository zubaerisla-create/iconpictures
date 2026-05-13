// app/doctor/appointments/upcoming/page.tsx
"use client";

import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { useListConsultationsQuery } from "@/lib/store/slices/consultationsApiSlice";
import { useAppSelector } from "@/lib/store/hooks";
import { AlertCircle, Video, Phone, MessageSquare } from 'lucide-react';

// Default avatar
const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80";

// Helper functions
const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

const getConsultationTypeDisplay = (type: string): { text: string; icon: React.ReactNode; color: string } => {
  switch(type) {
    case 'VIDEO':
      return { 
        text: 'Video Call', 
        icon: <Video size={18} className="text-blue-600" />,
        color: 'bg-blue-50 text-blue-700 border-blue-200'
      };
    case 'AUDIO':
      return { 
        text: 'Audio Call', 
        icon: <Phone size={18} className="text-green-600" />,
        color: 'bg-green-50 text-green-700 border-green-200'
      };
    case 'CHAT':
      return { 
        text: 'Chat', 
        icon: <MessageSquare size={18} className="text-purple-600" />,
        color: 'bg-purple-50 text-purple-700 border-purple-200'
      };
    default:
      return { 
        text: type, 
        icon: null,
        color: 'bg-gray-50 text-gray-700 border-gray-200'
      };
  }
};

export default function UpcomingAppointments() {
  const router = useRouter();
  const { accessToken } = useAppSelector((state) => state.auth);
  const [error, setError] = useState<string | null>(null);

  // Fetch confirmed consultations from API
  const { 
    data: appointments = [], 
    isLoading, 
    error: fetchError,
    refetch 
  } = useListConsultationsQuery({ status: 'CONFIRMED' });

  // Handle fetch error
  useEffect(() => {
    if (fetchError) {
      console.error("Error fetching upcoming appointments:", fetchError);
      setError("Failed to load upcoming appointments. Please try again.");
    }
  }, [fetchError]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetch]);

  const handleJoin = (appointment: any) => {
    console.log('Joining appointment:', appointment);
    
    switch(appointment.consultation_type) {
      case 'VIDEO':
        router.push(`/doctor/custom-feature/video-call/${appointment.id}`);
        break;
      case 'AUDIO':
        router.push(`/doctor/custom-feature/audio-call/${appointment.id}`);
        break;
      case 'CHAT':
        router.push(`/doctor/custom-feature/chat/${appointment.id}`);
        break;
      default:
        console.error('Unknown consultation type:', appointment.consultation_type);
    }
  };

  // Log the data to debug
  console.log('Upcoming appointments data:', appointments);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading upcoming appointments...</p>
        </div>
      </div>
    );
  }

  if (!appointments || appointments.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Upcoming Appointments</h3>
          <p className="text-gray-600">You don't have any confirmed appointments.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {appointments.map((appointment, index) => {
          const typeConfig = getConsultationTypeDisplay(appointment.consultation_type);
          
          return (
            <div
              key={appointment.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden
                       transform transition-all duration-500 ease-out
                       hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2
                       hover:border-blue-300 cursor-pointer group
                       animate-fade-in-scale"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Shimmer overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-700
                            translate-x-[-100%] group-hover:translate-x-[100%] 
                            transition-transform duration-1000 pointer-events-none"></div>

              <div className="p-6 pb-6 relative z-10">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="relative w-28 h-28 overflow-hidden
                                  transform transition-all duration-500
                                  group-hover:scale-110 group-hover:rotate-3
                                  ring-gray-200 group-hover:ring-4 group-hover:ring-blue-300
                                  shadow-lg group-hover:shadow-xl rounded-xl">
                      <Image
                        src={DEFAULT_AVATAR}
                        alt={appointment.patient_name}
                        width={112}
                        height={112}
                        className="object-cover w-full h-full transform transition-transform duration-700 
                                 group-hover:scale-110"
                      />
                      
                      {/* Pulse ring */}
                      <div className="absolute inset-0 rounded-xl border-3 border-blue-400 
                                    animate-ping-slow opacity-0 group-hover:opacity-75"></div>
                    </div>

                    {/* Online indicator */}
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full 
                                  border-3 border-white shadow-lg animate-pulse-scale"></div>
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Patient Name and Status */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-900
                                     transform transition-all duration-300
                                     group-hover:text-blue-600 group-hover:scale-[1.02]
                                     origin-left mb-1">
                          {appointment.patient_name}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-600 font-medium">
                            {formatTime(appointment.start_time)}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="text-sm text-gray-600 font-medium">
                            {appointment.date}
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full
                                   shadow-sm">
                        Confirmed
                      </span>
                    </div>

                    {/* Consultation Type Badge */}
                    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg mt-3
                                  border ${typeConfig.color} shadow-sm`}>
                      {typeConfig.icon}
                      <span className="text-sm font-medium">
                        {typeConfig.text}
                      </span>
                    </div>

                    {/* Time Range */}
                    <div className="mt-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      <span className="font-medium text-gray-700">Time:</span>
                      <span className="ml-2 text-gray-600">
                        {formatTime(appointment.start_time)} - {formatTime(appointment.end_time)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Join Button */}
              <div className="px-6 pb-6 relative z-10">
                <button
                  onClick={() => handleJoin(appointment)}
                  className={`w-full font-semibold py-4 rounded-xl text-lg
                           transform transition-all duration-300
                           hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5
                           active:scale-95 group/button
                           relative overflow-hidden shadow-lg
                           ${appointment.consultation_type === 'VIDEO' 
                             ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800' 
                             : appointment.consultation_type === 'AUDIO'
                             ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                             : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800'
                           }`}
                >
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                                 -translate-x-full group-hover/button:translate-x-full 
                                 transition-transform duration-700"></span>

                  <span className="relative flex items-center justify-center gap-2 text-white">
                    {appointment.consultation_type === 'VIDEO' && <Video size={20} />}
                    {appointment.consultation_type === 'AUDIO' && <Phone size={20} />}
                    {appointment.consultation_type === 'CHAT' && <MessageSquare size={20} />}
                    <span>
                      Join {appointment.consultation_type === 'VIDEO' ? 'Video Call' : 
                            appointment.consultation_type === 'AUDIO' ? 'Audio Call' : 'Chat'}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

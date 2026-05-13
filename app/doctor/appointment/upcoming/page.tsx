// app/doctor/appointments/upcoming/page.tsx
"use client";

import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { useListConsultationsQuery } from "@/lib/store/slices/consultationsApiSlice";
import { useAppSelector } from "@/lib/store/hooks";
import { formatTime, getConsultationTypeDisplay, getStatusConfig, DEFAULT_AVATAR } from "@/lib/utils/appointmentHelpers";
import { AlertCircle } from 'lucide-react';

export default function UpcomingAppointments() {
  const router = useRouter();
  const { accessToken } = useAppSelector((state) => state.auth);
  const [error, setError] = useState<string | null>(null);

  // Fetch confirmed consultations from API
  const { 
    data: consultationsData, 
    isLoading, 
    error: fetchError,
    refetch 
  } = useListConsultationsQuery({ status: 'CONFIRMED' });

  useEffect(() => {
    if (fetchError) {
      console.error("Error fetching upcoming appointments:", fetchError);
      setError("Failed to load upcoming appointments. Please try again.");
    }
  }, [fetchError]);

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetch]);

  const handleJoinCall = (appointmentId: string, type: string) => {
    if (type === 'VIDEO') {
      router.push(`/doctor/custom-feature/video-call/${appointmentId}`);
    } else if (type === 'AUDIO') {
      router.push(`/doctor/custom-feature/audio-call/${appointmentId}`);
    } else {
      router.push(`/doctor/custom-feature/chat/${appointmentId}`);
    }
  };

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

  const appointments = consultationsData?.results || [];

  if (appointments.length === 0) {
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
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {appointments.map((appt, index) => {
          const statusConfig = getStatusConfig(appt.status);
          
          return (
            <div
              key={appt.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden
                       transform transition-all duration-500 ease-out
                       hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2
                       hover:border-blue-300 cursor-pointer group
                       animate-fade-in-scale"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-700
                            translate-x-[-100%] group-hover:translate-x-[100%] 
                            transition-transform duration-1000 pointer-events-none"></div>

              <div className="p-6 pb-6 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="relative w-28 h-28 overflow-hidden
                                  transform transition-all duration-500
                                  group-hover:scale-110 group-hover:rotate-3
                                  ring-gray-200 group-hover:ring-4 group-hover:ring-blue-300
                                  shadow-lg group-hover:shadow-xl rounded-xl">
                      <Image
                        src={DEFAULT_AVATAR}
                        alt={appt.patient_name}
                        width={112}
                        height={112}
                        className="object-cover w-full h-full transform transition-transform duration-700 
                                 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full 
                                  border-3 border-white shadow-lg animate-pulse-scale"></div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-900
                                     transform transition-all duration-300
                                     group-hover:text-blue-600 group-hover:scale-[1.02]
                                     origin-left mb-1">
                          {appt.patient_name}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-600 font-medium">
                            {formatTime(appt.start_time)} • {appt.date}
                          </span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                            {statusConfig.text}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 text-base text-gray-700 bg-gray-50 p-3 rounded-lg">
                      <span className="font-medium text-gray-800">Meeting type:</span>
                      <span className="ml-2 font-semibold text-gray-800 group-hover:text-blue-600">
                        {getConsultationTypeDisplay(appt.consultation_type)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 relative z-10">
                <button
                  onClick={() => handleJoinCall(appt.id, appt.consultation_type)}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 
                           hover:from-blue-700 hover:to-blue-800
                           text-white font-semibold py-4 rounded-xl text-lg
                           transform transition-all duration-300
                           hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5
                           active:scale-95 group/button
                           relative overflow-hidden shadow-lg"
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                                 -translate-x-full group-hover/button:translate-x-full 
                                 transition-transform duration-700"></span>
                  <span className="relative flex items-center justify-center gap-2">
                    <span>Join {getConsultationTypeDisplay(appt.consultation_type)}</span>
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

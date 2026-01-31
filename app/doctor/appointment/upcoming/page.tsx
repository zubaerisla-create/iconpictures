"use client";

import React from 'react'
import Image from "next/image";
import { useRouter } from 'next/navigation';

type Appointment = {
  id: string;
  name: string;
  age: number;
  time: string;
  type: string;
  reason: string;
  urgent: boolean;
  photoUrl: string;
};

const mockAppointments: Appointment[] = [
  {
    id: "1",
    name: "David Smith",
    age: 15,
    time: "11:00 AM",
    type: "Audio call",
    reason: "Regular Checkup,Blood Pressure",
    urgent: true,
    photoUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "2",
    name: "John Doe",
    age: 15,
    time: "11:00 AM",
    type: "Audio call",
    reason: "Regular Checkup,Blood Pressure",
    urgent: true,
    photoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
];

const Page = () => {
  const router = useRouter();

  const handleJoinChat = (appointmentId: string) => {
    router.push(`/doctor/custom-feature/chat/${appointmentId}`);
  };

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {mockAppointments.map((appt, index) => (
        <div
          key={appt.id}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden
                     transform transition-all duration-500 ease-out
                     hover:shadow-2xl hover:scale-[1.03] hover:-translate-y-2
                     hover:border-blue-300
                     cursor-pointer group
                     animate-fade-in-scale"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Shimmer overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-700
                        translate-x-[-100%] group-hover:translate-x-[100%] 
                        transition-transform duration-1000 pointer-events-none"></div>

          {/* Card Content */}
          <div className="p-4 pb-5 relative z-10">
            {/* Header row: photo + name + badge */}
            <div className="flex items-start gap-3">
              {/* Avatar with animations */}
              <div className="relative flex-shrink-0">
                <div className="relative  h-full w-full overflow-hidden
                              transform transition-all duration-500
                              group-hover:scale-110 group-hover:rotate-6
                              ring-gray-200 group-hover:ring-4 group-hover:ring-blue-300
                              shadow-md group-hover:shadow-xl">
                  <Image
                    src={appt.photoUrl}
                    alt={appt.name}
                    width={100}
                    height={100}
                    className="object-cover rounded-md transform transition-transform duration-700 
                             group-hover:scale-110"
                    
                  />

                  {/* Pulse ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-blue-400 
                                animate-ping-slow opacity-0 group-hover:opacity-75"></div>
                </div>

                {/* Online indicator */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full 
                              border-2 border-white shadow-md animate-pulse-scale"></div>
              </div>

              <div className="flex-1 min-w-0">
                {/* Name and Badge */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-lg text-gray-900 truncate
                               transform transition-all duration-300
                               group-hover:text-blue-600 group-hover:scale-[1.02]
                               origin-left">
                    {appt.name}
                  </h3>
                  {appt.urgent && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full 
                                   text-xs font-medium bg-red-50 text-red-700 border border-red-200
                                   transform transition-all duration-300
                                   group-hover:scale-110 group-hover:bg-red-100
                                   animate-pulse-subtle shadow-sm">
                      Urgent
                    </span>
                  )}
                </div>

                {/* Age and Time */}
                <div className="text-sm text-gray-600 space-y-1
                              transition-colors duration-300
                              group-hover:text-gray-800">
                  <p className="flex items-center gap-1.5 animate-fade-in-left animation-delay-100">
                    <span className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-blue-500 
                                   transition-colors duration-300"></span>
                    <span>{appt.age} years old</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span>{appt.time}</span>
                  </p>

                  {/* Reason Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 
                                text-xs font-medium px-2.5 py-1.5 rounded-md mt-1.5
                                transform transition-all duration-300
                                group-hover:bg-amber-100 group-hover:scale-[1.02]
                                shadow-sm group-hover:shadow-md
                                animate-fade-in-left animation-delay-200 border border-amber-100">
                    <span className="text-amber-600 transform transition-transform duration-300
                                   group-hover:rotate-12">ⓘ</span>
                    <span>{appt.reason}</span>
                  </div>
                </div>

                {/* Meeting Type */}
                <p className="mt-3 text-sm text-gray-700
                            animate-fade-in-left animation-delay-300
                            transition-colors duration-300
                            group-hover:text-gray-900">
                  Meeting type :{" "}
                  <span className="font-medium text-gray-800 
                                 transition-all duration-300
                                 group-hover:text-blue-600">
                    {appt.type}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Join Button */}
          <div className="px-4 pb-5 relative z-10">
            <button
              type="button"
              onClick={() => handleJoinChat(appt.id)}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 
                       hover:from-blue-700 hover:to-blue-800
                       text-white font-medium py-3.5 rounded-lg text-base 
                       transform transition-all duration-300
                       hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5
                       active:scale-95
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                       group/button
                       animate-fade-in-up animation-delay-400
                       relative overflow-hidden"
            >
              {/* Shimmer effect on button */}
              <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                             -translate-x-full group-hover/button:translate-x-full 
                             transition-transform duration-700"></span>

              <span className="relative flex items-center justify-center gap-2">
                <span className="transform transition-transform duration-300 
                               group-hover/button:scale-110"></span>
                <span>Join Chat</span>
              </span>
            </button>
          </div>
        </div>
      ))}


    </div>
  )
}

export default Page
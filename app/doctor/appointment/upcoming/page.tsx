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

  // here is the handle of join chat

  const handleJoinChat = (appointmentId: string) => {
    router.push(`/doctor/custom-feature/chat/${appointmentId}`);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {mockAppointments.map((appt, index) => (
        <div
          key={appt.id}
          className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden
                     transform transition-all duration-500 ease-out
                     hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2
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
          <div className="p-6 pb-6 relative z-10">
            {/* Header row: photo + name + badge */}
            <div className="flex items-start gap-4">
              {/* Avatar with animations */}
              <div className="relative flex-shrink-0">
                <div className="relative w-28 h-28 overflow-hidden
                              transform transition-all duration-500
                              group-hover:scale-110 group-hover:rotate-3
                              ring-gray-200 group-hover:ring-4 group-hover:ring-blue-300
                              shadow-lg group-hover:shadow-xl rounded-xl">
                  <Image
                    src={appt.photoUrl}
                    alt={appt.name}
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
                {/* Name and Badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900
                                 transform transition-all duration-300
                                 group-hover:text-blue-600 group-hover:scale-[1.02]
                                 origin-left mb-1">
                      {appt.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 font-medium">
                        {appt.age} years old
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-sm text-gray-600 font-medium">
                        {appt.time}
                      </span>
                    </div>
                  </div>
                  {appt.urgent && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full 
                                   text-sm font-semibold bg-red-50 text-red-700 border border-red-200
                                   transform transition-all duration-300
                                   group-hover:scale-105 group-hover:bg-red-100
                                   animate-pulse-subtle shadow-md">
                      Urgent
                    </span>
                  )}
                </div>

                {/* Reason Badge */}
                <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 
                              text-sm font-medium px-3 py-2 rounded-lg mt-3
                              transform transition-all duration-300
                              group-hover:bg-amber-100 group-hover:scale-[1.01]
                              shadow-md group-hover:shadow-lg
                              animate-fade-in-left animation-delay-200 border border-amber-100">
                  <span className="text-amber-600 transform transition-transform duration-300
                                 group-hover:rotate-12">ⓘ</span>
                  <span>{appt.reason}</span>
                </div>

                {/* Meeting Type */}
                <div className="mt-5 text-base text-gray-700
                            animate-fade-in-left animation-delay-300
                            transition-colors duration-300
                            group-hover:text-gray-900 bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium text-gray-800">Meeting type:</span>
                  <span className="ml-2 font-semibold text-gray-800 
                                 transition-all duration-300
                                 group-hover:text-blue-600">
                    {appt.type}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Join Button */}
          <div className="px-6 pb-6 relative z-10">
            <button
              type="button"
              onClick={() => handleJoinChat(appt.id)}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 
                       hover:from-blue-700 hover:to-blue-800
                       text-white font-semibold py-4 rounded-xl text-lg
                       transform transition-all duration-300
                       hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5
                       active:scale-95
                       focus:outline-none focus:ring-3 focus:ring-blue-400 focus:ring-offset-3
                       group/button
                       animate-fade-in-up animation-delay-400
                       relative overflow-hidden shadow-lg"
            >
              {/* Shimmer effect on button */}
              <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                             -translate-x-full group-hover/button:translate-x-full 
                             transition-transform duration-700"></span>

              <span className="relative flex items-center justify-center gap-2">
                <svg className="w-5 h-5 transition-transform duration-300 group-hover/button:scale-110" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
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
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
    reason: "Regular Checkup, Blood Pressure",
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
    reason: "Regular Checkup, Blood Pressure",
    urgent: true,
    photoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
];

const Page = () => {
  const router = useRouter();

  const handleJoinChat = (appointmentId: string) => {
    // Navigate to chat page with the appointment ID
    router.push(`/doctor/custom-feature/chat/${appointmentId}`);
    
    // Alternative: Navigate to doctor's chat page
    // router.push(`/doctor/chat/${appointmentId}`);
  };

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {mockAppointments.map((appt) => (
        <div
          key={appt.id}
          className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
        >
          {/* Card Content */}
          <div className="p-4 pb-5">
            {/* Header row: photo + name + badge */}
            <div className="flex items-start gap-3">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={appt.photoUrl}
                  alt={appt.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 56px, 64px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900 truncate">
                    {appt.name}
                  </h3>
                  {appt.urgent && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                      Urgent
                    </span>
                  )}
                </div>

                <div className="mt-1.5 text-sm text-gray-600 space-y-0.5">
                  <p className="flex items-center gap-1.5">
                    • {appt.age} years old &nbsp; {appt.time}
                  </p>
                  <div className="inline-flex items-center gap-1.5 bg-amber-50/70 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-md mt-1.5">
                    <span className="text-amber-600">ⓘ</span>
                    {appt.reason}
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-700">
                  Meeting type :{" "}
                  <span className="font-medium text-gray-800">{appt.type}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Join Button */}
          <div className="px-4 pb-5">
            <button
              type="button"
              onClick={() => handleJoinChat(appt.id)}
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-3.5 rounded-lg text-base transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              Join Chat
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Page
// app/doctor/appointments/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function Appointment() {
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const timeSlots = ["12:00 PM", "1:00 PM", "2:00 PM", "3:30 PM"];

  const handleRescheduleClick = () => {
    setShowRescheduleModal(true);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
  };

  const handleSend = () => {
    if (selectedSlot) {
      alert(`Reschedule request sent for ${selectedSlot}`);
      setShowRescheduleModal(false);
    }
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Example Requested card */}
        <div className="rounded-none rounded-tr-4xl rounded-bl-4xl border-2 border-blue-400 shadow-lg overflow-hidden
                transform transition-all duration-500 ease-out
                hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1
                hover:border-blue-500
                animate-slide-in-right
                group cursor-pointer">

          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  animate-shimmer pointer-events-none"></div>

          <div className="p-5 pb-4 relative z-10">
            <div className="flex flex-row items-start gap-4">

              {/* Avatar Section with animations */}
              <div className="relative">
                <div className="relative h-full rounded-xl overflow-hidden
                      transform transition-all duration-500
                      group-hover:scale-110 group-hover:rotate-3
                      ring-4 ring-transparent group-hover:ring-blue-300
                      shadow-md group-hover:shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80"
                    alt="Patient"
                    height={100}
                    width={100}
                    className="transform transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Pulse ring animation */}
                  <div className="absolute inset-0 rounded-xl border-2 border-blue-400 
                        animate-ping-slow opacity-75"></div>
                </div>

                {/* Online status indicator */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full 
                      border-3 border-white shadow-lg
                      animate-pulse-scale flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>

                {/* Urgent indicator with animation */}
                <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs font-bold
                      w-8 h-8 rounded-full flex items-center justify-center
                      animate-bounce-subtle shadow-lg
                      border-2 border-white">
                  <span className="animate-pulse">!</span>
                </div>
              </div>

              {/* Info Section */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-900
                       transform transition-all duration-300
                       group-hover:text-blue-600 group-hover:scale-105
                       origin-left">
                    David Smith
                  </h3>
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full
                         transform transition-all duration-300
                         group-hover:scale-110 group-hover:bg-red-200
                         animate-pulse-subtle
                         shadow-sm group-hover:shadow-md">
                    Urgent
                  </span>
                </div>

                <div className="mt-1 text-sm text-gray-600 space-y-0.5
                      transform transition-all duration-300
                      group-hover:text-gray-800">
                  <p className="flex items-center gap-1 animate-fade-in-left animation-delay-100">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                    15 years old • 11:00 AM
                  </p>
                  <p className="text-amber-700 bg-[#FF7C041A] inline-block px-2.5 py-2 rounded-md text-xs mt-2
                      transform transition-all duration-300
                      group-hover:bg-amber-100 group-hover:scale-105
                      animate-fade-in-left animation-delay-200
                      shadow-sm group-hover:shadow-md">
                    Regular Checkup • Blood Pressure
                  </p>
                </div>

                <p className="mt-3 text-sm text-gray-700
                    animate-fade-in-left animation-delay-300
                    transition-colors duration-300
                    group-hover:text-gray-900">
                  Meeting type : <span className="font-medium text-blue-600 
                                        transition-all duration-300
                                        group-hover:text-blue-700">Audio call</span>
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons with stagger animation */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-5 py-4 flex gap-3
                border-t border-gray-200">
            <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2.5 rounded-lg text-sm
                     transform transition-all duration-300
                     hover:scale-110 hover:shadow-lg hover:-translate-y-1
                     active:scale-95
                     border border-red-200 hover:border-red-300
                     group/decline
                     animate-fade-in-up animation-delay-400">
              <span className="inline-block transform transition-transform duration-300 group-hover/decline:rotate-90">×</span>
              <span className="ml-1">Decline</span>
            </button>

            <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                     text-white font-medium py-2.5 rounded-lg text-sm
                     transform transition-all duration-300
                     hover:scale-110 hover:shadow-xl hover:-translate-y-1
                     active:scale-95
                     group/accept
                     animate-fade-in-up animation-delay-500
                     relative overflow-hidden">
              <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full
                     group-hover/accept:translate-x-full transition-transform duration-700"></span>
              <span className="relative inline-block transform transition-transform duration-300 group-hover/accept:scale-125">✓</span>
              <span className="relative ml-1">Accept</span>
            </button>

            <button
              onClick={handleRescheduleClick}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg text-sm
               transform transition-all duration-300
               hover:scale-110 hover:shadow-lg hover:-translate-y-1
               active:scale-95
               border border-gray-300 hover:border-gray-400
               group/reschedule
               animate-fade-in-up animation-delay-600">
              <span className="inline-block transform transition-transform duration-300 group-hover/reschedule:rotate-180">🔄</span>
              <span className="ml-1">Reschedule</span>
            </button>
          </div>
        </div>


        {/* Add more cards ... */}
      </div>

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="relative px-6 pt-4">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-700"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl  text-gray-900">
                Reschedule Appointment
              </h2>
            </div>

            <div className="px-6 py-2">
              <p className="text-gray-600 text-sm leading-relaxed">
                All selected slots are unavailable. Please choose a new time for the patient.
              </p>

              <div className="mt-6 flex flex-wrap  gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleSlotSelect(slot)}
                    className={`px-6 py-3 rounded-lg text-sm font-medium transition-all border ${selectedSlot === slot
                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 py-5 bg-gray-50 ">
              <button
                onClick={handleSend}
                disabled={!selectedSlot}
                className={`w-full py-3.5 rounded-xl font-medium text-white transition-all ${selectedSlot ? "bg-blue-600 hover:bg-blue-700 shadow-md" : "bg-blue-300 cursor-not-allowed"
                  }`}
              >
                Send to patient
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
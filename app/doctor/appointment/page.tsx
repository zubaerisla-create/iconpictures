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
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          <div className="p-5 pb-4">
            <div className="flex items-start gap-4">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80"
                  alt="Patient"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg text-gray-900">David Smith</h3>
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    Urgent
                  </span>
                </div>
                <div className="mt-1 text-sm text-gray-600 space-y-0.5">
                  <p>• 15 years old • 11:00 AM</p>
                  <p className="text-amber-700 bg-amber-50 inline-block px-2.5 py-0.5 rounded-md text-xs mt-2">
                    Regular Checkup • Blood Pressure
                  </p>
                </div>
                <p className="mt-3 text-sm text-gray-700">
                  Meeting type : <span className="font-medium">Audio call</span>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t bg-gray-50 px-5 py-4 flex gap-3">
            <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2.5 rounded-lg text-sm">
              × Decline
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm">
              ✓ Accept
            </button>
            <button
              onClick={handleRescheduleClick}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg text-sm"
            >
              Reschedule
            </button>
          </div>
        </div>

        {/* Add more cards ... */}
      </div>

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="relative px-6 pt-6 pb-4 border-b">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-700"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl font-bold text-center text-gray-900">
                Reschedule Appointment
              </h2>
            </div>

            <div className="px-6 py-6 text-center">
              <p className="text-gray-600 text-sm leading-relaxed">
                All selected slots are unavailable. Please choose a new time for the patient.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleSlotSelect(slot)}
                    className={`px-6 py-3 rounded-lg text-sm font-medium transition-all border ${
                      selectedSlot === slot
                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 py-5 bg-gray-50 border-t">
              <button
                onClick={handleSend}
                disabled={!selectedSlot}
                className={`w-full py-3.5 rounded-xl font-medium text-white transition-all ${
                  selectedSlot ? "bg-blue-600 hover:bg-blue-700 shadow-md" : "bg-blue-300 cursor-not-allowed"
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
// app/doctor/appointments/page.tsx  (or wherever your page lives)

"use client"; // ← Important: we need client-side interactivity

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react"; // optional close icon — npm install lucide-react

export default function AppointmentRequestsPage() {
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const timeSlots = ["12:00 PM", "1:00 AM", "2:00 PM"]; // you can make dynamic later

  const handleRescheduleClick = () => {
    setShowRescheduleModal(true);
    setSelectedSlot(null); // reset selection
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
  };

  const handleSend = () => {
    if (selectedSlot) {
      alert(`Reschedule request sent for ${selectedSlot}`);
      // Here you would call your API, update state, etc.
      setShowRescheduleModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 relative">
      {/* Hero / Banner Section */}
      <div className="relative h-64 md:h-72 bg-gradient-to-r from-cyan-400 to-teal-500 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 lg:px-20">
          {/* Left - Images group */}
          <div className="relative w-3/5 md:w-1/2 h-full flex items-center">
            <div className="relative z-20 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/40 shadow-2xl transform -rotate-6">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&auto=format&fit=crop&q=80"
                alt="Doctor female"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative z-10 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/40 shadow-2xl -ml-10 transform rotate-6">
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=80"
                alt="Doctor male"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden md:block relative z-0 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl -ml-10">
              <Image
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&auto=format&fit=crop&q=80"
                alt="Doctor"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right - Text */}
          <div className="text-white z-30 max-w-md">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              Patient Care, In Your Control
            </h1>
            <p className="mt-3 text-white/90 text-base md:text-lg">
              Appointments, consultations, and reports — all in one place
            </p>
          </div>
        </div>

        {/* Logo */}
        <div className="absolute top-5 left-6 md:left-12 flex items-center gap-2 text-white">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold text-xl shadow-md">
            +
          </div>
          <span className="font-bold text-xl tracking-tight">Medikal</span>
        </div>

        {/* Wavy line */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-20 text-teal-50/30"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
          fill="currentColor"
        >
          <path d="M0,96L80,112C160,128,320,160,480,160C640,160,800,128,960,112C1120,96,1280,96,1360,96L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" />
        </svg>
      </div>

      {/* Tabs */}
      <div className="px-5 md:px-12 lg:px-20 -mt-10 relative z-30">
        <div className="inline-flex bg-white rounded-full shadow-md p-1.5">
          {["Requested", "Upcoming", "Ongoing", "Completed"].map((tab) => (
            <button
              key={tab}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all ${
                tab === "Requested"
                  ? "bg-teal-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Appointment Cards */}
      <div className="px-5 md:px-12 lg:px-20 mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1 - with Reschedule trigger */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          <div className="p-5 pb-4">
            <div className="flex items-start gap-4">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80"
                  alt="David Smith"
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
                  <p>• 15 years old  11:00 AM</p>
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

          {/* Action Buttons */}
          <div className="border-t bg-gray-50 px-5 py-4 flex gap-3">
            <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2.5 rounded-lg text-sm transition-colors">
              × Decline
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5">
              ✓ Accept
            </button>
            <button
              onClick={handleRescheduleClick}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg text-sm transition-colors"
            >
              Reschedule
            </button>
          </div>
        </div>

        {/* Card 2 - same structure, you can add onClick here too */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          {/* ... same content as before ... */}
          <div className="border-t bg-gray-50 px-5 py-4 flex gap-3">
            <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2.5 rounded-lg text-sm transition-colors">
              × Decline
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-1.5">
              ✓ Accept
            </button>
            <button
              onClick={handleRescheduleClick}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg text-sm transition-colors"
            >
              Reschedule
            </button>
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────
          Reschedule Modal (matches your screenshot style)
      ──────────────────────────────────────────────── */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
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

            {/* Body */}
            <div className="px-6 py-6 text-center">
              <p className="text-gray-600 text-sm leading-relaxed">
                All selected slots are unavailable. Please choose a new time for the patient.
              </p>

              {/* Time slots */}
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

            {/* Footer */}
            <div className="px-6 py-5 bg-gray-50 border-t">
              <button
                onClick={handleSend}
                disabled={!selectedSlot}
                className={`w-full py-3.5 rounded-xl font-medium text-white transition-all ${
                  selectedSlot
                    ? "bg-blue-600 hover:bg-blue-700 shadow-md"
                    : "bg-blue-300 cursor-not-allowed"
                }`}
              >
                Send to patient
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
"use client"
import { useState } from 'react';
import { CalendarDays, Clock, X } from "lucide-react";

export default function Booking() {
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const appointments = [
    {
      id: 1,
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      date: "24 October, 2025",
      time: "9:30 PM",
      doctor: "Dr. Emily Rodriguez",
    },
    {
      id: 2,
      name: "Cody Fisher",
      avatar: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=150",
      date: "24 October, 2025",
      time: "9:30 PM",
      doctor: "Dr. Emily Rodriguez",
    },
    {
      id: 3,
      name: "Floyd Miles",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      date: "24 October, 2025",
      time: "9:30 PM",
      doctor: "Dr. Emily Rodriguez",
    },
    // ... other appointments
  ];

  const openReschedule = (appt: any) => {
    setSelectedAppointment(appt);
    setIsRescheduleOpen(true);
  };

  const closeModal = () => {
    setIsRescheduleOpen(false);
    setSelectedAppointment(null);
  };

  // Example available slots (you would fetch these in real app)
  const availableSlots = [
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:30 PM",
    "4:15 PM",
    "5:00 PM",
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Appointments</h1>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                {/* Header with name, avatar, date/time */}
                <div className="mb-4 flex items-start gap-3">
                  <img
                    src={appt.avatar}
                    alt={appt.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{appt.name}</h3>
                    <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        <span>{appt.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{appt.time}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Doctor name */}
                <div className="mb-5 text-sm text-gray-600">
                  <span className="font-medium text-gray-700">{appt.doctor}</span>
                </div>

                {/* Action buttons */}
                <div className="mt-auto flex gap-3">
                  <button
                    className="
                      flex flex-1 items-center justify-center gap-2 
                      rounded-xl bg-emerald-600 px-4 py-3 
                      font-medium text-white 
                      transition-colors hover:bg-emerald-700 
                      active:bg-emerald-800
                    "
                  >
                    <span className="text-lg leading-none">✓</span>
                    <span>Accept</span>
                  </button>

                  <button
                    onClick={() => openReschedule(appt)}
                    className="
                      flex flex-1 items-center justify-center gap-2 
                      rounded-xl border border-blue-600 px-4 py-3 
                      font-medium text-blue-600 
                      transition-colors hover:bg-blue-50 
                      active:bg-blue-100
                    "
                  >
                    <span className="text-lg leading-none">↻</span>
                    <span>Reschedule</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reschedule Modal */}
      {isRescheduleOpen && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Reschedule Appointment
              </h2>
              <button
                onClick={closeModal}
                className="p-1 rounded-full hover:bg-gray-100 transition"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Patient / Doctor Info */}
            <div className="p-6 border-b">
              <div className="flex items-center gap-4">
                <img
                  src={selectedAppointment.avatar}
                  alt={selectedAppointment.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-100"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedAppointment.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    with {selectedAppointment.doctor}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Current: {selectedAppointment.date} • {selectedAppointment.time}
                  </p>
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div className="p-6">
              <h3 className="text-base font-medium text-gray-800 mb-4">
                Select new time slot
              </h3>

              <div className="grid grid-cols-3 gap-3">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    className={`
                      py-3 px-4 rounded-lg text-sm font-medium border
                      transition-colors
                      ${
                        slot === "2:00 PM"
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-gray-300 hover:bg-gray-50"
                      }
                    `}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-sm text-gray-500">
                All the slots are booked now. Kindly send the client another time.
              </p>
            </div>

            {/* Footer */}
            <div className="px-6 py-5 bg-gray-50 border-t flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Send to patient
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
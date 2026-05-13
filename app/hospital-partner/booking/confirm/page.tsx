"use client"
import { useState } from 'react';
import Image from "next/image";
import { CalendarDays, Clock, X } from "lucide-react";

interface MedicalHistoryRecord {
  title: string;
  date: string;
  icon: string;
  status: string;
  color: string;
}

interface Appointment {
  id: number;
  name: string;
  avatar: string;
  age: number;
  date: string;
  time: string;
  doctor: string;
  medicalHistory: MedicalHistoryRecord[];
}

export default function Page() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const appointments: Appointment[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      age: 34,
      date: "24 October, 2025",
      time: "9:30 PM",
      doctor: "Dr. Emily Rodriguez",
      medicalHistory: [
        {
          title: "Blood Test Result",
          date: "Nov 18, 2025",
          icon: "🧪",
          status: "All Normal",
          color: "bg-orange-100 text-orange-700",
        },
        {
          title: "Regular Checkup",
          date: "Nov 20, 2025",
          icon: "❤️",
          status: "Blood Pressure Stable",
          color: "bg-teal-100 text-teal-700",
        },
        {
          title: "Medicine Renewal",
          date: "Nov 18, 2025",
          icon: "💊",
          status: "Amlodipine 5 MG",
          color: "bg-purple-100 text-purple-700",
        },
      ],
    },
    {
      id: 2,
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      age: 42,
      date: "24 October, 2025",
      time: "9:30 PM",
      doctor: "Dr. Emily Rodriguez",
      medicalHistory: [
        { title: "Blood Test", date: "Nov 10, 2025", icon: "🧪", status: "Normal", color: "bg-orange-100 text-orange-700" },
      ],
    },
    // ... other appointments (add avatar, age, medicalHistory as needed)
  ];

  const openDetails = (appt: Appointment) => {
    setSelectedAppointment(appt);
    setIsDetailsOpen(true);
  };

  const closeModal = () => {
    setIsDetailsOpen(false);
    setSelectedAppointment(null);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-9xl">
        

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Header / Info */}
                <div className="flex items-start gap-4 p-5 pb-4">
                  <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={appt.avatar}
                      alt={appt.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="truncate text-base font-semibold text-gray-900">
                      {appt.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays size={15} className="text-gray-500" />
                        <span>{appt.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={15} className="text-gray-500" />
                        <span>{appt.time}</span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm text-gray-600">
                      <span className="font-medium text-gray-800">{appt.doctor}</span>
                    </p>
                  </div>
                </div>

                {/* Footer - Button */}
                <div className="mt-auto border-t border-gray-100 bg-gray-50 px-5 py-4">
                  <button
                    onClick={() => openDetails(appt)}
                    className="
                      w-full rounded-lg bg-blue-600 px-5 py-3 
                      text-sm font-medium text-white 
                      transition-colors hover:bg-blue-700 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                    "
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Patient Details Modal */}
      {isDetailsOpen && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Patient Details
              </h2>
              <button
                onClick={closeModal}
                className="p-1 rounded-full hover:bg-gray-100 transition"
              >
                <X size={22} className="text-gray-600" />
              </button>
            </div>

            {/* Patient Info */}
            <div className="p-6 border-b">
              <div className="flex flex-col items-center text-center">
                <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-blue-100 shadow-sm mb-4">
                  <Image
                    src={selectedAppointment.avatar}
                    alt={selectedAppointment.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedAppointment.name}
                </h3>
                <p className="text-gray-600 mt-1">
                  {selectedAppointment.age} Years Old
                </p>
              </div>
            </div>

            {/* Medical History */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Medical History
              </h3>

              <div className="space-y-4">
                {selectedAppointment.medicalHistory.map((record, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${record.color}`}>
                      <span className="text-xl">{record.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{record.title}</h4>
                      <p className="text-sm text-gray-600 mt-0.5">{record.status}</p>
                      <p className="text-xs text-gray-500 mt-1">{record.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

        
          </div>
        </div>
      )}
    </>
  );
}

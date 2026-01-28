"use client";

import Image from "next/image";

type Appointment = {
  id: string;
  name: string;
  age: number;
  time: string;
  reason: string;
  type: string;
  urgent?: boolean;
  photoUrl: string;
  showPrescriptionButton?: boolean;
};

const mockCompletedAppointments: Appointment[] = [
  {
    id: "1",
    name: "David Smith",
    age: 15,
    time: "11:00 AM",
    reason: "Regular Checkup,Blood Pressure",
    type: "Audio call",
    urgent: true,
    photoUrl:
      "https://images.pexels.com/photos/3942834/pexels-photo-3942834.jpeg?auto=compress&cs=tinysrgb&w=800",
    showPrescriptionButton: true,
  },
  {
    id: "2",
    name: "David Smith",
    age: 15,
    time: "11:00 AM",
    reason: "Regular Checkup,Blood Pressure",
    type: "Audio call",
    urgent: false,
    photoUrl:
      "https://images.pexels.com/photos/3942834/pexels-photo-3942834.jpeg?auto=compress&cs=tinysrgb&w=800",
    showPrescriptionButton: false,
  },
];


const page = () => {
  return (
<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {mockCompletedAppointments.map((appt) => (
        <div
          key={appt.id}
          className="bg-white border border-green-500/50 rounded-xl overflow-hidden shadow-sm hover:shadow transition-shadow"
        >
          <div className="p-4 flex flex-col gap-4">
            {/* Header: photo + name + urgent badge */}
            <div className="flex items-start gap-3">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={appt.photoUrl}
                  alt={appt.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900 truncate">
                    {appt.name}
                  </h3>

                  {appt.urgent && (
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-red-50 text-red-600 rounded-full border border-red-200/70">
                      Urgent
                    </span>
                  )}
                </div>

                <div className="mt-1 text-sm text-gray-600">
                  • {appt.age} years old {appt.time}
                </div>
              </div>
            </div>

            {/* Reason */}
            <div className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-800 text-sm px-3 py-1.5 rounded-lg w-fit max-w-full">
              <span className="text-base">ⓘ</span>
              {appt.reason}
            </div>

            {/* Meeting type */}
            <div className="text-sm text-gray-700">
              Meeting type :{" "}
              <span className="font-medium text-gray-800">{appt.type}</span>
            </div>

            {/* Footer buttons / status */}
            <div className="flex items-center gap-3 mt-2">
              <div className="px-3.5 py-1.5 bg-green-100 text-green-700 text-sm font-medium rounded-lg border border-green-200">
                Completed
              </div>

              {appt.showPrescriptionButton && (
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2">
                  Send Prescription
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
    
  )
}

export default page
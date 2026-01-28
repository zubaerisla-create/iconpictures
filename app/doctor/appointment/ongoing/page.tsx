"use client"
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react'

const Page = () => {
  const router = useRouter();

  const appointments = [
    {
      id: "1",
      name: "David Smith",
      age: 15,
      time: "11:00 AM",
      reason: "Regular Checkup,Blood Pressure",
      type: "Audio call",
      urgent: true,
      photoUrl: "https://images.pexels.com/photos/3942834/pexels-photo-3942834.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    // Add more items here...
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {appointments.map((appt) => (
        <div
          key={appt.id}
          className="bg-white border-2 border-green-500/40 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          {/* Main content padding */}
          <div className="p-4 pb-5 flex flex-col gap-4">
            {/* Top row: avatar + name + badge */}
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={appt.photoUrl}
                  alt={appt.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 64px, 72px"
                  priority={false}
                />
              </div>

              {/* Name + badge */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900 truncate">
                    {appt.name}
                  </h3>

                  {appt.urgent && (
                    <span className="inline-flex px-2.5 py-0.5 text-xs font-medium bg-red-50 text-red-600 rounded-full border border-red-200/70 whitespace-nowrap">
                      Urgent
                    </span>
                  )}
                </div>

                {/* Age + time */}
                <div className="mt-1 text-sm text-gray-700 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span>• {appt.age} years old</span>
                  <span>• {appt.time}</span>
                </div>
              </div>
            </div>

            {/* Reason tag */}
            <div className="inline-flex items-center gap-1.5 bg-orange-50/80 text-orange-800 text-sm font-medium px-3 py-1.5 rounded-lg w-fit max-w-full">
              <span className="text-orange-600 text-base">ⓘ</span>
              {appt.reason}
            </div>

            {/* Meeting type */}
            <div className="text-sm text-gray-700">
              Meeting type :{" "}
              <span className="font-medium text-gray-800">{appt.type}</span>
            </div>
          </div>
          
          {/* Join button */}
          <div className="px-4 pb-4">
            <button
              onClick={() => router.push(`/doctor/custom-feature/video-call/${appt.id}`)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Join {appt.type}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Page
// app/page.tsx  (or app/doctor/dashboard/page.tsx)
import { CalendarDays, DollarSign, MessageSquare, Star, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header / Greeting Card */}
      <div className="relative bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-2xl overflow-hidden mx-4 mt-6 md:mx-8 lg:mx-12 shadow-xl">
        <div className="px-6 py-8 md:px-10 md:py-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Good Morning</h1>
              <p className="text-xl md:text-2xl mt-1">Mr. Aligato</p>
              <p className="mt-3 text-white/90">How are you feeling today?</p>
            </div>

            <div className="flex-shrink-0">
              {/* You can replace with real image or use placeholder */}
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white/30 shadow-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-5xl">👨‍⚕️</span>
                {/* <Image src="/doctor-avatar.png" alt="Doctor" width={140} height={140} className="object-cover" /> */}
              </div>
            </div>
          </div>
        </div>

        {/* Profile completed badge */}
        <div className="absolute top-4 right-4 md:top-6 md:right-8 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
          <span className="text-green-300 text-lg">✓</span>
          <span>Profile Completed</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 mt-8 md:px-8 lg:px-12">
        <StatCard icon={<Users className="w-6 h-6" />} label="Patients" value="120" />
        <StatCard icon={<CalendarDays className="w-6 h-6" />} label="Appointment" value="8" />
        <StatCard
          icon={<Star className="w-6 h-6" />}
          label="Ratings"
          value="4.3"
          subValue="4.3"
          colored
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Earning"
          value="$1290"
          colored
        />
      </div>

      {/* Today's Appointments */}
      <div className="mt-10 px-4 md:px-8 lg:px-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Today's Appointment</h2>
          <button className="text-teal-600 hover:text-teal-800 font-medium text-sm flex items-center gap-1">
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AppointmentCard
            name="David"
            type="Urgent"
            reason="Regular Checkup"
            time="10:00 AM"
            age="15 years old"
            gender="female" // for avatar styling
            callType="Audio Call"
          />

          <AppointmentCard
            name="John"
            type="General"
            reason="Fever"
            time="10:00 AM"
            age="55 years old"
            gender="male"
            callType="Video Call"
          />

          {/* Add more cards as needed */}
        </div>
      </div>

      {/* This Week Summary */}
      <div className="mt-10 px-4 md:px-8 lg:px-12 pb-12">
        <h2 className="text-xl font-bold text-gray-800 mb-4">This Week</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <WeekCard icon={<MessageSquare />} label="Consultations" value="5 Patients" />
          <WeekCard icon={<Star />} label="Ratings" value="5.00" colored />
          <WeekCard icon={<DollarSign />} label="Earnings" value="$120" colored />
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────
// Reusable Components
// ────────────────────────────────────────────────

type StatCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue?: string;
  colored?: boolean;
};

function StatCard({ icon, label, value, subValue, colored = false }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-lg ${
            colored ? "bg-teal-100 text-teal-600" : "bg-gray-100 text-gray-600"
          }`}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-800 mt-0.5">{value}</p>
          {subValue && <p className="text-xs text-gray-400">★ {subValue}</p>}
        </div>
      </div>
    </div>
  );
}

type AppointmentCardProps = {
  name: string;
  type: "Urgent" | "General";
  reason: string;
  time: string;
  age: string;
  gender: "male" | "female";
  callType: "Audio Call" | "Video Call";
};

function AppointmentCard({
  name,
  type,
  reason,
  time,
  age,
  gender,
  callType,
}: AppointmentCardProps) {
  const typeColor = type === "Urgent" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700";

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        <div
          className={`w-14 h-14 rounded-full flex-shrink-0 ${
            gender === "female" ? "bg-pink-100" : "bg-blue-100"
          } flex items-center justify-center text-2xl`}
        >
          {gender === "female" ? "👩" : "👨"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate">{name}</h3>
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColor}`}
            >
              {type}
            </span>
          </div>

          <p className="text-sm text-gray-600 mt-1">{reason}</p>
          <p className="text-xs text-gray-500 mt-2">{age}</p>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-base font-medium text-gray-900">{time}</p>
            <button
              className={`text-xs px-4 py-2 rounded-lg font-medium ${
                callType.includes("Video")
                  ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              {callType}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeekCard({
  icon,
  label,
  value,
  colored = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  colored?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
      <div
        className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4 ${
          colored ? "bg-teal-100 text-teal-600" : "bg-gray-100 text-gray-600"
        }`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}
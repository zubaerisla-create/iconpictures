// app/doctor/schedule/page.tsx

"use client";

import { useState } from "react";
import { ChevronLeft, Calendar, Clock, CheckCircle2 } from "lucide-react";

const times = [
  "9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM",
  "1:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

type DaySchedule = {
  active: boolean;
  selectedSlots: string[];
};

export default function BookAvailability() {
  const [days, setDays] = useState<Record<string, DaySchedule>>({
    Monday:    { active: true,  selectedSlots: ["9:00 PM", "10:00 PM", "4:00 PM", "5:00 PM"] },
    Tuesday:   { active: true,  selectedSlots: ["9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM", "4:00 PM"] },
    Wednesday: { active: true,  selectedSlots: ["10:00 PM", "11:00 PM"] },
    Thursday:  { active: true,  selectedSlots: ["9:00 PM", "4:00 PM", "5:00 PM"] },
    Friday:    { active: false, selectedSlots: [] },
    Saturday:  { active: false, selectedSlots: [] },
    // Sunday:    { active: false, selectedSlots: [] }, // optional
  });

  const activeDaysCount = Object.values(days).filter(d => d.active).length;
  const totalSlotsCount = Object.values(days).reduce((sum, d) => sum + d.selectedSlots.length, 0);

  const toggleDayActive = (day: string) => {
    setDays(prev => ({
      ...prev,
      [day]: { ...prev[day], active: !prev[day].active },
    }));
  };

  const toggleSlot = (day: string, time: string) => {
    setDays(prev => {
      const current = prev[day];
      const selected = current.selectedSlots.includes(time)
        ? current.selectedSlots.filter(t => t !== time)
        : [...current.selectedSlots, time];

      return {
        ...prev,
        [day]: { ...current, selectedSlots: selected },
      };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/70 pb-12">
 

      <div className="max-w-9xl mx-auto px-4 ">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={<Calendar size={24} />}
            label="Active Days"
            value={activeDaysCount.toString()}
            gradient="from-cyan-500 to-blue-600"
          />
          <StatCard
            icon={<Clock size={24} />}
            label="Weekly Slot Days"
            value={totalSlotsCount.toString()}
            gradient="from-teal-500 to-cyan-600"
          />
          <StatCard
            icon={<CheckCircle2 size={24} />}
            label="Status"
            value="Active"
            gradient="from-emerald-500 to-teal-600"
          />
        </div>

        {/* Days */}
        <div className="space-y-6">
          {Object.entries(days).map(([day, schedule]) => (
            <div key={day} className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="px-5 py-4 flex items-center justify-between bg-gray-50/80 border-b">
                <div className="flex items-center gap-3">
                  <h3 className="font-medium text-gray-800">{day}</h3>
                  <span className="text-sm text-gray-500">
                    {schedule.selectedSlots.length} Slot{schedule.selectedSlots.length !== 1 ? "s" : ""}
                  </span>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={schedule.active}
                    onChange={() => toggleDayActive(day)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {schedule.active && (
                <div className="p-5 flex flex-wrap gap-2.5">
                  {times.map(time => {
                    const isSelected = schedule.selectedSlots.includes(time);
                    return (
                      <button
                        key={time}
                        onClick={() => toggleSlot(day, time)}
                        className={`
                          px-4 py-2 text-sm font-medium rounded-lg transition-all border
                          ${isSelected
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                            : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50/60"
                          }
                        `}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  gradient,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  gradient: string;
}) {
  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-xl p-5 text-white shadow-md`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{label}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
        <div className="opacity-80">{icon}</div>
      </div>
    </div>
  );
}
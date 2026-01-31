"use client";

import { useState } from "react";
import { ChevronLeft, Calendar, Clock, CheckCircle2, ChevronDown } from "lucide-react";

const times = [
  "9:00 PM", "10:00 PM", "11:00 PM", "12:00 PM",
  "1:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

type DaySchedule = {
  active: boolean;
  selectedSlots: string[];
};

export default function BookAvailability() {
  const [days, setDays] = useState<Record<string, DaySchedule>>({
    Monday: { active: true, selectedSlots: ["10:00 PM", "11:00 PM", "12:00 PM", "4:00 PM", "5:00 PM"] },
    Tuesday: { active: true, selectedSlots: ["10:00 PM", "11:00 PM", "12:00 PM", "4:00 PM", "5:00 PM"] },
    Wednesday: { active: true, selectedSlots: ["11:00 PM", "12:00 PM", "4:00 PM", "5:00 PM"] },
    Thursday: { active: true, selectedSlots: ["10:00 PM", "11:00 PM", "4:00 PM", "5:00 PM"] },
    Friday: { active: false, selectedSlots: [] },
    Saturday: { active: false, selectedSlots: [] },
  });

  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: false,
    Saturday: false,
  });

  const activeDaysCount = Object.values(days).filter(d => d.active).length;
  const totalSlotsCount = Object.values(days).reduce((sum, d) => sum + d.selectedSlots.length, 0);

  const toggleDayActive = (day: string) => {
    setDays(prev => ({
      ...prev,
      [day]: { ...prev[day], active: !prev[day].active },
    }));

    // Auto expand when turning on
    if (!days[day].active) {
      setExpandedDays(prev => ({ ...prev, [day]: true }));
    }
  };

  const toggleExpanded = (day: string) => {
    setExpandedDays(prev => ({ ...prev, [day]: !prev[day] }));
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
    <div className="min-h-screen bg-[#F5F5F5] pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 mb-6
                    sticky top-0 z-10 shadow-sm backdrop-blur-sm bg-white/95">
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-gray-100 rounded-full 
                           transition-all duration-300 transform 
                           hover:scale-110 active:scale-90 group">
            <ChevronLeft size={20} className="text-gray-700 transition-transform duration-300
                                            group-hover:-translate-x-0.5" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Schedule</h1>
        </div>
      </div>

      <div className=" mx-auto px-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatCard
            icon={<Calendar size={20} />}
            label="Active Days"
            value={activeDaysCount.toString()}
          />
          <StatCard
            icon={<Clock size={20} />}
            label="Weekly Slot"
            value={totalSlotsCount.toString()}
          />
          <StatCard
            icon={<CheckCircle2 size={20} />}
            label="Status Active"
            value="Active"
          />
        </div>

        {/* Days Schedule */}
        <div className="space-y-4">
          {Object.entries(days).map(([day, schedule], index) => {
            const isExpanded = expandedDays[day] && schedule.active;

            return (
              <div
                key={day}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden
                         transition-all duration-300 hover:shadow-md"
              >
                {/* Day Header */}
                <div className="px-5 py-3.5 flex items-center justify-between
                              transition-all duration-300 group cursor-pointer"
                  onClick={() => schedule.active && toggleExpanded(day)}>
                  <div className="flex items-center gap-3 flex-1">
                    <h3 className="font-medium text-gray-900 text-base
                                 transition-colors duration-300 group-hover:text-blue-600">
                      {day}
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-gray-500 font-medium">
                        {schedule.selectedSlots.length} Slot
                      </span>
                      {schedule.active && schedule.selectedSlots.length > 0 && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                        </div>
                      )}
                    </div>

                    {/* Chevron indicator */}
                    {schedule.active && (
                      <ChevronDown
                        size={18}
                        className={`text-gray-400 transition-all duration-300 ml-auto
                                  ${isExpanded ? 'rotate-180' : 'rotate-0'}
                                  group-hover:text-blue-600`}
                      />
                    )}
                  </div>

                  {/* Toggle Switch */}
                  <label className="relative inline-flex items-center cursor-pointer ml-4"
                    onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={schedule.active}
                      onChange={() => toggleDayActive(day)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 rounded-full peer 
                                  peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-200
                                  peer-checked:bg-blue-500
                                  after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                                  after:bg-white after:rounded-full after:h-5 after:w-5 
                                  after:transition-all after:duration-300 after:shadow-md
                                  peer-checked:after:translate-x-5
                                  transition-all duration-300
                                  hover:shadow-lg hover:scale-105 active:scale-95"></div>
                  </label>
                </div>

                {/* Time Slots - Smooth Collapse */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-2">
                      <div className="flex flex-wrap gap-2.5">
                        {times.map((time, idx) => {
                          const isSelected = schedule.selectedSlots.includes(time);
                          return (
                            <button
                              key={time}
                              onClick={() => toggleSlot(day, time)}
                              className={`
                                relative px-5 py-2.5 text-sm font-medium rounded-lg 
                                transition-all duration-300 transform overflow-hidden
                                hover:scale-105 active:scale-95
                                ${isSelected
                                  ? "bg-[#0B8AD9] text-white shadow-md hover:shadow-lg hover:bg-[#0976BD]"
                                  : "bg-white text-gray-700 border border-gray-300 hover:border-blue-400 hover:bg-blue-50 shadow-sm hover:shadow"
                                }
                              `}
                              style={{
                                transitionDelay: isExpanded ? `${idx * 30}ms` : '0ms',
                                transform: isExpanded ? 'scale(1)' : 'scale(0.8)',
                                opacity: isExpanded ? 1 : 0,
                              }}
                            >
                              {/* Ripple effect on click */}
                              <span className="relative z-10">{time}</span>

                              {/* Selection animation */}
                              {isSelected && (
                                <span className="absolute inset-0 bg-white/20 animate-ping-once"></span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-gradient-to-br from-[#4FACB8] to-[#5B9BD5] rounded-2xl p-5 text-white shadow-md
                transform transition-all duration-500 hover:shadow-xl hover:scale-[1.02]
                cursor-pointer group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated shimmer effect */}
      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                    transition-transform duration-1000 ${isHovered ? 'translate-x-full' : '-translate-x-full'
        }`}></div>

      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90 mb-1 
                         transition-all duration-300 group-hover:opacity-100">
              {label}
            </p>
            <p className="text-3xl font-bold transform transition-all duration-500
                        group-hover:scale-110 origin-left inline-block">
              {value}
            </p>
          </div>
          <div className="opacity-90 transform transition-all duration-500
                        group-hover:scale-125 group-hover:rotate-12 group-hover:opacity-100">
            {icon}
          </div>
        </div>
      </div>

      {/* Pulse effect on hover */}
      <div className={`absolute inset-0 rounded-2xl border-2 border-white/30 
                     transition-all duration-500 ${isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-0'
        }`}></div>
    </div>
  );
}
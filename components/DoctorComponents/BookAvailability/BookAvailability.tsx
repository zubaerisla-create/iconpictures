// app/doctor/custom-feature/book-availability/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Calendar, Clock, CheckCircle2, ChevronDown, Save, AlertCircle, X } from "lucide-react";
import { useAppSelector } from "@/lib/store/hooks";
import { 
  useGetAvailabilityQuery, 
  useCreateAvailabilityMutation,
  useUpdateAvailabilityMutation,
  useDeleteAvailabilityMutation,
  AvailabilitySlot 
} from "@/lib/store/slices/availabilityApiSlice";

// Map days to API day_of_week (0=Monday to 6=Sunday)
const dayToNumber: Record<string, number> = {
  "Monday": 0,
  "Tuesday": 1,
  "Wednesday": 2,
  "Thursday": 3,
  "Friday": 4,
  "Saturday": 5,
  "Sunday": 6,
};

const numberToDay: Record<number, string> = {
  0: "Monday",
  1: "Tuesday",
  2: "Wednesday",
  3: "Thursday",
  4: "Friday",
  5: "Saturday",
  6: "Sunday",
};

// Convert 12-hour time format to 24-hour format for API (HH:MM:SS)
const convertTo24Hour = (time12h: string): string => {
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');
  
  // Convert to 24-hour format
  let hour24 = parseInt(hours, 10);
  
  if (modifier === 'PM' && hour24 !== 12) {
    hour24 += 12;
  }
  if (modifier === 'AM' && hour24 === 12) {
    hour24 = 0;
  }
  
  // Format as HH:MM:SS
  return `${hour24.toString().padStart(2, '0')}:${minutes}:00`;
};

// Convert 24-hour format to 12-hour format for display
const convertTo12Hour = (time24h: string): string => {
  const [hours, minutes] = time24h.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

// Add 1 hour to a time string
const addOneHour = (time24h: string): string => {
  const [hours, minutes] = time24h.split(':');
  let hour = parseInt(hours, 10);
  hour = (hour + 1) % 24;
  return `${hour.toString().padStart(2, '0')}:${minutes}:00`;
};

// Available time slots in 12-hour format (starting times only)
const availableTimes = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM"
];

type DaySchedule = {
  active: boolean;
  selectedSlots: string[];
  apiSlots?: AvailabilitySlot[];
};

export default function BookAvailability() {
  const router = useRouter();
  const { user, accessToken } = useAppSelector((state) => state.auth);
  
  // Permission popup state
  const [showPermissionPopup, setShowPermissionPopup] = useState(false);
  const [permissionMessage, setPermissionMessage] = useState("");
  
  // API hooks
  const { data: availabilityData, isLoading, error, refetch } = useGetAvailabilityQuery(undefined, {
    skip: !accessToken,
  });
  
  const [createAvailability, { isLoading: isCreating }] = useCreateAvailabilityMutation();
  const [updateAvailability, { isLoading: isUpdating }] = useUpdateAvailabilityMutation();
  const [deleteAvailability] = useDeleteAvailabilityMutation();
  
  const [days, setDays] = useState<Record<string, DaySchedule>>({
    Monday: { active: false, selectedSlots: [] },
    Tuesday: { active: false, selectedSlots: [] },
    Wednesday: { active: false, selectedSlots: [] },
    Thursday: { active: false, selectedSlots: [] },
    Friday: { active: false, selectedSlots: [] },
    Saturday: { active: false, selectedSlots: [] },
    Sunday: { active: false, selectedSlots: [] },
  });

  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: false,
    Saturday: false,
    Sunday: false,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Check for permission error in initial load
  useEffect(() => {
    if (error) {
      console.error("Availability fetch error:", error);
      
      if ('data' in error && error.data && typeof error.data === 'object') {
        const errorData = error.data as any;
        
        // Check for permission error
        if (errorData.detail === "You do not have permission to perform this action.") {
          setPermissionMessage(errorData.detail);
          setShowPermissionPopup(true);
        }
        // Check for validation errors
        else if (errorData.non_field_errors) {
          setSaveError(errorData.non_field_errors.join(', '));
        }
      }
    }
  }, [error]);

  // Load availability data from API
  useEffect(() => {
    if (availabilityData && availabilityData.length > 0) {
      console.log("Loading availability data:", availabilityData);
      
      // Group slots by day
      const slotsByDay: Record<string, AvailabilitySlot[]> = {};
      
      availabilityData.forEach(slot => {
        const dayName = numberToDay[slot.day_of_week];
        if (!slotsByDay[dayName]) {
          slotsByDay[dayName] = [];
        }
        slotsByDay[dayName].push(slot);
      });
      
      // Update days state
      setDays(prev => {
        const newDays = { ...prev };
        
        Object.entries(slotsByDay).forEach(([dayName, slots]) => {
          if (newDays[dayName]) {
            // Convert API time format to display format
            const selectedSlots = slots.map(slot => convertTo12Hour(slot.start_time));
            
            newDays[dayName] = {
              active: slots.some(slot => slot.is_active),
              selectedSlots,
              apiSlots: slots,
            };
          }
        });
        
        return newDays;
      });
    }
  }, [availabilityData]);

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
    
    // Clear any previous messages
    setSaveError(null);
    setSaveSuccess(false);
    setValidationErrors([]);
  };

  const toggleExpanded = (day: string) => {
    setExpandedDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const toggleSlot = (day: string, time: string) => {
    setDays(prev => {
      const current = prev[day];
      const selected = current.selectedSlots.includes(time)
        ? current.selectedSlots.filter(t => t !== time)
        : [...current.selectedSlots, time].sort((a, b) => {
            // Sort times chronologically
            const getHour = (t: string) => {
              const [hour, period] = t.split(' ');
              let h = parseInt(hour);
              if (period === 'PM' && h !== 12) h += 12;
              if (period === 'AM' && h === 12) h = 0;
              return h;
            };
            return getHour(a) - getHour(b);
          });

      return {
        ...prev,
        [day]: { ...current, selectedSlots: selected },
      };
    });
    
    // Clear any previous messages
    setSaveError(null);
    setSaveSuccess(false);
    setValidationErrors([]);
  };

  const validateSlots = (): boolean => {
    const errors: string[] = [];
    
    // Check each day for overlapping slots
    Object.entries(days).forEach(([dayName, schedule]) => {
      if (schedule.active && schedule.selectedSlots.length > 0) {
        // Check for consecutive slots (you might want to customize this)
        const times = schedule.selectedSlots.map(t => {
          const [hour, period] = t.split(' ');
          let h = parseInt(hour);
          if (period === 'PM' && h !== 12) h += 12;
          if (period === 'AM' && h === 12) h = 0;
          return h;
        }).sort((a, b) => a - b);
        
        // Check for gaps (optional validation)
        for (let i = 0; i < times.length - 1; i++) {
          if (times[i + 1] - times[i] > 1) {
            // This is just a warning, not an error
            console.log(`Warning: Gap in ${dayName} schedule`);
          }
        }
      }
    });
    
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    setValidationErrors([]);
    
    if (!validateSlots()) {
      setIsSaving(false);
      return;
    }
    
    try {
      let hasChanges = false;
      
      // Process each day
      for (const [dayName, schedule] of Object.entries(days)) {
        const dayNumber = dayToNumber[dayName];
        
        // Get existing API slots for this day
        const existingSlots = schedule.apiSlots || [];
        
        // Convert selected slots to API format
        const selectedSlotsSet = new Set(schedule.selectedSlots);
        
        // Slots to create (selected but not in API)
        const slotsToCreate = schedule.selectedSlots.filter(time => {
          const time24h = convertTo24Hour(time);
          return !existingSlots.some(slot => slot.start_time === time24h);
        });
        
        // Slots to delete (in API but not selected)
        const slotsToDelete = existingSlots.filter(slot => {
          const time12h = convertTo12Hour(slot.start_time);
          return !selectedSlotsSet.has(time12h);
        });
        
        // Slots to update (active status)
        const slotsToUpdate = existingSlots.filter(slot => {
          const time12h = convertTo12Hour(slot.start_time);
          return selectedSlotsSet.has(time12h) && slot.is_active !== schedule.active;
        });
        
        // Create new slots
        for (const time of slotsToCreate) {
          try {
            hasChanges = true;
            const startTime24h = convertTo24Hour(time);
            const endTime24h = addOneHour(startTime24h); // Add 1 hour for end time
            
            console.log(`Creating slot for ${dayName} at ${time} (${startTime24h} - ${endTime24h})`);
            
            await createAvailability({
              day_of_week: dayNumber,
              start_time: startTime24h,
              end_time: endTime24h, // Required field - set to 1 hour later
              is_active: schedule.active,
            }).unwrap();
          } catch (err: any) {
            console.error("Error creating slot:", err);
            
            // Check for validation errors
            if (err.data) {
              const errorData = err.data;
              if (errorData.non_field_errors) {
                setSaveError(errorData.non_field_errors.join(', '));
              } else if (errorData.start_time) {
                setSaveError(`Start time error: ${errorData.start_time.join(', ')}`);
              } else if (errorData.end_time) {
                setSaveError(`End time error: ${errorData.end_time.join(', ')}`);
              } else if (errorData.detail === "You do not have permission to perform this action.") {
                setPermissionMessage(errorData.detail);
                setShowPermissionPopup(true);
                setIsSaving(false);
                return;
              } else {
                setSaveError(JSON.stringify(errorData));
              }
            }
            throw err;
          }
        }
        
        // Delete removed slots
        for (const slot of slotsToDelete) {
          if (slot.id) {
            try {
              hasChanges = true;
              console.log(`Deleting slot for ${dayName} at ${convertTo12Hour(slot.start_time)}`);
              await deleteAvailability(slot.id).unwrap();
            } catch (err: any) {
              console.error("Error deleting slot:", err);
              if (err.data?.detail === "You do not have permission to perform this action.") {
                setPermissionMessage(err.data.detail);
                setShowPermissionPopup(true);
                setIsSaving(false);
                return;
              }
              throw err;
            }
          }
        }
        
        // Update active status for existing slots
        for (const slot of slotsToUpdate) {
          if (slot.id) {
            try {
              hasChanges = true;
              console.log(`Updating slot for ${dayName} at ${convertTo12Hour(slot.start_time)} to active=${schedule.active}`);
              await updateAvailability({
                id: slot.id,
                data: { is_active: schedule.active },
              }).unwrap();
            } catch (err: any) {
              console.error("Error updating slot:", err);
              if (err.data?.detail === "You do not have permission to perform this action.") {
                setPermissionMessage(err.data.detail);
                setShowPermissionPopup(true);
                setIsSaving(false);
                return;
              }
              throw err;
            }
          }
        }
      }
      
      if (hasChanges) {
        // Refresh data
        await refetch();
        
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError("No changes to save");
      }
      
    } catch (err: any) {
      console.error("Error saving availability:", err);
      
      // Check for permission error in general catch
      if (err.data?.detail === "You do not have permission to perform this action.") {
        setPermissionMessage(err.data.detail);
        setShowPermissionPopup(true);
      } else if (err.data?.non_field_errors) {
        setSaveError(err.data.non_field_errors.join(', '));
      } else if (err.data?.message) {
        setSaveError(err.data.message);
      } else {
        setSaveError("Failed to save availability. Please try again.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading availability...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-8">
      {/* Permission Error Popup */}
      {showPermissionPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-md w-full animate-scaleIn">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle size={24} className="text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Permission Denied</h3>
              </div>
              <button 
                onClick={() => setShowPermissionPopup(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                {permissionMessage || "You do not have permission to manage availability."}
              </p>
              <p className="text-sm text-gray-500">
                This feature is only available for doctors. Please contact support if you believe this is an error.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => router.push('/doctor/custom-feature/home')}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Go to Home
              </button>
              <button
                onClick={() => setShowPermissionPopup(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 mb-6
                    sticky top-0 z-10 shadow-sm backdrop-blur-sm bg-white/95">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => router.back()}
              className="p-1.5 hover:bg-gray-100 rounded-full 
                       transition-all duration-300 transform 
                       hover:scale-110 active:scale-90 group"
            >
              <ChevronLeft size={20} className="text-gray-700 transition-transform duration-300
                                            group-hover:-translate-x-0.5" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Schedule Availability</h1>
          </div>
          
          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={isSaving || isCreating || isUpdating}
            className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg
                     transition-all duration-300 transform hover:scale-105 active:scale-95
                     hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed
                     ${(isSaving || isCreating || isUpdating) ? 'animate-pulse' : ''}`}
          >
            <Save size={18} />
            {isSaving || isCreating || isUpdating ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Success/Error Messages */}
      {saveSuccess && (
        <div className="mx-4 mb-4 p-3 bg-green-50 border border-green-200 rounded-lg animate-slideDown">
          <p className="text-sm text-green-600 text-center">Availability saved successfully!</p>
        </div>
      )}

      {saveError && (
        <div className="mx-4 mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
          <div className="flex items-center justify-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <p className="text-sm text-red-600 text-center">{saveError}</p>
          </div>
        </div>
      )}

      {validationErrors.length > 0 && (
        <div className="mx-4 mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg animate-slideDown">
          <div className="flex items-center justify-center gap-2">
            <AlertCircle size={16} className="text-yellow-600" />
            <p className="text-sm text-yellow-600 text-center">{validationErrors.join(', ')}</p>
          </div>
        </div>
      )}

      <div className="mx-auto px-4 max-w-7xl">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatCard
            icon={<Calendar size={20} />}
            label="Active Days"
            value={activeDaysCount.toString()}
          />
          <StatCard
            icon={<Clock size={20} />}
            label="Total Slots"
            value={totalSlotsCount.toString()}
          />
          <StatCard
            icon={<CheckCircle2 size={20} />}
            label="Status"
            value={activeDaysCount > 0 ? "Available" : "Unavailable"}
          />
        </div>

        {/* Days Schedule */}
        <div className="space-y-4">
          {Object.entries(days).map(([day, schedule]) => {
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
                        {schedule.selectedSlots.length} {schedule.selectedSlots.length === 1 ? 'Slot' : 'Slots'}
                      </span>
                      {schedule.active && schedule.selectedSlots.length > 0 && (
                        <div className="relative">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <div className="absolute inset-0 w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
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
                        {availableTimes.map((time, idx) => {
                          const isSelected = schedule.selectedSlots.includes(time);
                          return (
                            <button
                              key={time}
                              onClick={() => toggleSlot(day, time)}
                              disabled={!schedule.active}
                              className={`
                                relative px-5 py-2.5 text-sm font-medium rounded-lg 
                                transition-all duration-300 transform overflow-hidden
                                hover:scale-105 active:scale-95
                                ${!schedule.active ? 'opacity-50 cursor-not-allowed' : ''}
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
                              <span className="relative z-10">{time}</span>
                              {isSelected && (
                                <span className="absolute inset-0 bg-white/20 animate-ping-once"></span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-gray-400 mt-3">
                        Each slot is 1 hour long
                      </p>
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

// app/doctor/appointments/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, AlertCircle, Check, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useListConsultationsQuery, useUpdateConsultationStatusMutation } from "@/lib/store/slices/consultationsApiSlice";
import { useAppSelector } from "@/lib/store/hooks";

// Default avatar
const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80";

// Helper functions
const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

const getConsultationTypeDisplay = (type: string): string => {
  switch(type) {
    case 'VIDEO': return 'Video Call';
    case 'AUDIO': return 'Audio Call';
    case 'CHAT': return 'Chat';
    default: return type;
  }
};

export default function PendingAppointments() {
  const router = useRouter();
  const { accessToken } = useAppSelector((state) => state.auth);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Fetch pending consultations from API
  const { 
    data: appointments = [], // Default to empty array
    isLoading, 
    error: fetchError,
    refetch 
  } = useListConsultationsQuery({ status: 'PENDING' });

  const [updateStatus, { isLoading: isUpdating }] = useUpdateConsultationStatusMutation();

  // Handle fetch error
  useEffect(() => {
    if (fetchError) {
      console.error("Error fetching appointments:", fetchError);
      setError("Failed to load appointments. Please try again.");
    }
  }, [fetchError]);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (successMessage || error) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, error]);

  const handleAccept = async (appointmentId: string) => {
    try {
      setError(null);
      setSuccessMessage(null);
      
      console.log('Accepting appointment:', appointmentId);
      
      const response = await updateStatus({
        id: appointmentId,
        status: { status: 'CONFIRMED' }
      }).unwrap();
      
      console.log('Appointment confirmed:', response);
      setSuccessMessage('Appointment confirmed successfully!');
      refetch(); // Refresh the list
      
    } catch (error: any) {
      console.error('Failed to accept appointment:', error);
      setError(error?.data?.message || 'Failed to accept appointment');
    }
  };

  const handleDecline = async (appointmentId: string) => {
    try {
      setError(null);
      setSuccessMessage(null);
      
      console.log('Declining appointment:', appointmentId);
      
      const response = await updateStatus({
        id: appointmentId,
        status: { status: 'CANCELLED' }
      }).unwrap();
      
      console.log('Appointment declined:', response);
      setSuccessMessage('Appointment declined successfully!');
      refetch(); // Refresh the list
      
    } catch (error: any) {
      console.error('Failed to decline appointment:', error);
      setError(error?.data?.message || 'Failed to decline appointment');
    }
  };

  const handleRescheduleClick = (appointment: any) => {
    setSelectedAppointment(appointment);
    setShowRescheduleModal(true);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
  };

  const handleSend = () => {
    if (selectedSlot && selectedAppointment) {
      alert(`Reschedule request sent for ${selectedAppointment.patient_name} at ${selectedSlot}`);
      setShowRescheduleModal(false);
    }
  };

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

  // Log the data to see what we're getting
  console.log('Appointments:', appointments);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading appointments...</p>
        </div>
      </div>
    );
  }

  if (!appointments || appointments.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Pending Appointments</h3>
          <p className="text-gray-600">You don't have any pending appointment requests.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Success Message */}
      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg animate-slideDown">
          <div className="flex items-center gap-2">
            <Check size={16} className="text-green-600" />
            <p className="text-sm text-green-600">{successMessage}</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {appointments.map((appointment, index) => {
          console.log('Rendering appointment:', appointment); // Debug log
          
          return (
            <div
              key={appointment.id}
              className="rounded-none rounded-tr-4xl rounded-bl-4xl border-2 border-blue-400 shadow-lg overflow-hidden
                      transform transition-all duration-500 ease-out
                      hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1
                      hover:border-blue-500
                      animate-slide-in-right
                      group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-5 pb-4 relative z-10">
                <div className="flex flex-row items-start gap-4">
                  {/* Avatar Section */}
                  <div className="relative">
                    <div className="relative h-full rounded-xl overflow-hidden
                          transform transition-all duration-500
                          group-hover:scale-110 group-hover:rotate-3
                          ring-4 ring-transparent group-hover:ring-blue-300
                          shadow-md group-hover:shadow-xl">
                      <Image
                        src={DEFAULT_AVATAR}
                        alt={appointment.patient_name}
                        height={100}
                        width={100}
                        className="transform transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* Status indicator */}
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full 
                          border-3 border-white shadow-lg
                          animate-pulse-scale flex items-center justify-center">
                      <Clock size={14} className="text-white" />
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg text-gray-900
                           transform transition-all duration-300
                           group-hover:text-blue-600 group-hover:scale-105
                           origin-left">
                        {appointment.patient_name}
                      </h3>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full
                           transform transition-all duration-300
                           group-hover:scale-110 shadow-sm">
                        {appointment.status_display || 'Pending'}
                      </span>
                    </div>

                    <div className="mt-1 text-sm text-gray-600 space-y-0.5">
                      <p className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                        {formatTime(appointment.start_time)} • {appointment.date}
                      </p>
                      <p className="text-xs text-gray-500">
                        {appointment.start_time} - {appointment.end_time}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-gray-700">
                      Meeting type : <span className="font-medium text-blue-600">
                        {getConsultationTypeDisplay(appointment.consultation_type)}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-5 py-4 flex gap-3 border-t border-gray-200">
                <button 
                  onClick={() => handleDecline(appointment.id)}
                  disabled={isUpdating}
                  className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2.5 rounded-lg text-sm
                       transform transition-all duration-300
                       hover:scale-110 hover:shadow-lg hover:-translate-y-1
                       active:scale-95 border border-red-200 hover:border-red-300
                       group/decline disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="inline-block transform transition-transform duration-300 group-hover/decline:rotate-90">×</span>
                  <span className="ml-1">Decline</span>
                </button>

                <button 
                  onClick={() => handleAccept(appointment.id)}
                  disabled={isUpdating}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                       text-white font-medium py-2.5 rounded-lg text-sm
                       transform transition-all duration-300
                       hover:scale-110 hover:shadow-xl hover:-translate-y-1
                       active:scale-95 group/accept
                       relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full
                         group-hover/accept:translate-x-full transition-transform duration-700"></span>
                  <span className="relative inline-block transform transition-transform duration-300 group-hover/accept:scale-125">✓</span>
                  <span className="relative ml-1">Accept</span>
                </button>

                <button
                  onClick={() => handleRescheduleClick(appointment)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg text-sm
                   transform transition-all duration-300
                   hover:scale-110 hover:shadow-lg hover:-translate-y-1
                   active:scale-95 border border-gray-300 hover:border-gray-400
                   group/reschedule"
                >
                  <span className="inline-block transform transition-transform duration-300 group-hover/reschedule:rotate-180">🔄</span>
                  <span className="ml-1">Reschedule</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scaleIn">
            <div className="relative px-6 pt-4">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 
                         transition-transform hover:rotate-90 duration-300"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl text-gray-900">Reschedule Appointment</h2>
            </div>

            <div className="px-6 py-2">
              <p className="text-gray-600 text-sm leading-relaxed">
                {selectedAppointment?.patient_name}'s slot is unavailable. Please choose a new time.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {timeSlots.map((slot, index) => (
                  <button
                    key={slot}
                    onClick={() => handleSlotSelect(slot)}
                    className={`px-6 py-3 rounded-lg text-sm font-medium transition-all border
                             animate-fade-in-up transform hover:scale-105
                             ${selectedSlot === slot
                        ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-blue-400"
                      }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 py-5 bg-gray-50">
              <button
                onClick={handleSend}
                disabled={!selectedSlot}
                className={`w-full py-3.5 rounded-xl font-medium text-white transition-all 
                         transform hover:scale-105 active:scale-95
                         ${selectedSlot 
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
    </>
  );
}

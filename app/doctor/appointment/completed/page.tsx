// app/doctor/appointments/completed/page.tsx
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useListConsultationsQuery } from "@/lib/store/slices/consultationsApiSlice";
import { useAppSelector } from "@/lib/store/hooks";
import { formatTime, getConsultationTypeDisplay, getStatusConfig, DEFAULT_AVATAR } from "@/lib/utils/appointmentHelpers";
import { X, CheckCircle, AlertCircle } from "lucide-react";

export default function CompletedAppointments() {
  const { accessToken } = useAppSelector((state) => state.auth);
  const [error, setError] = useState<string | null>(null);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [prescriptionData, setPrescriptionData] = useState({
    medicines: [] as string[],
    newMedicine: "",
    notes: "",
  });

  // Fetch completed consultations from API
  const { 
    data: consultationsData, 
    isLoading, 
    error: fetchError,
    refetch 
  } = useListConsultationsQuery({ status: 'COMPLETED' });

  useEffect(() => {
    if (fetchError) {
      console.error("Error fetching completed appointments:", fetchError);
      setError("Failed to load completed appointments. Please try again.");
    }
  }, [fetchError]);

  const handleSendPrescription = (appointment: any) => {
    setSelectedPatient(appointment);
    setShowPrescriptionModal(true);
  };

  const handleAddMedicine = () => {
    if (prescriptionData.newMedicine.trim()) {
      setPrescriptionData({
        ...prescriptionData,
        medicines: [...prescriptionData.medicines, prescriptionData.newMedicine],
        newMedicine: "",
      });
    }
  };

  const handleRemoveMedicine = (index: number) => {
    setPrescriptionData({
      ...prescriptionData,
      medicines: prescriptionData.medicines.filter((_, i) => i !== index),
    });
  };

  const handleSubmitPrescription = () => {
    console.log("Prescription for:", selectedPatient?.patient_name);
    console.log("Medicines:", prescriptionData.medicines);
    console.log("Notes:", prescriptionData.notes);
    
    // Here you would call an API to save the prescription
    alert("Prescription sent successfully!");
    setShowPrescriptionModal(false);
    setPrescriptionData({ medicines: [], newMedicine: "", notes: "" });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading completed appointments...</p>
        </div>
      </div>
    );
  }

  const appointments = consultationsData?.results || [];

  if (appointments.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Completed Appointments</h3>
          <p className="text-gray-600">You don't have any completed appointments yet.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-slideDown">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {appointments.map((appt, index) => {
          const statusConfig = getStatusConfig(appt.status);
          
          return (
            <div
              key={appt.id}
              className="bg-white border border-green-500/50 rounded-xl overflow-hidden shadow-sm 
                       hover:shadow-md transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1
                       animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-4 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0
                                ring-2 ring-green-300 group-hover:ring-4 transition-all duration-300">
                    <Image
                      src={DEFAULT_AVATAR}
                      alt={appt.patient_name}
                      fill
                      className="object-cover transform transition-transform duration-500 hover:scale-110"
                      sizes="64px"
                    />
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full 
                                  border-2 border-white flex items-center justify-center">
                      <CheckCircle size={12} className="text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-base sm:text-lg text-gray-900 truncate
                                   hover:text-blue-600 transition-colors duration-300">
                        {appt.patient_name}
                      </h3>

                      <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full whitespace-nowrap
                                     ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                        {statusConfig.text}
                      </span>
                    </div>

                    <div className="mt-1 text-sm text-gray-600">
                      {formatTime(appt.start_time)} • {appt.date}
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-700">
                  Meeting type :{" "}
                  <span className="font-medium text-gray-800 hover:text-blue-600 transition-colors duration-300">
                    {getConsultationTypeDisplay(appt.consultation_type)}
                  </span>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <button 
                    onClick={() => handleSendPrescription(appt)}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 
                             hover:from-blue-700 hover:to-blue-800
                             text-white font-medium py-2.5 rounded-lg text-sm 
                             transform transition-all duration-300
                             hover:shadow-md hover:scale-[1.02] active:scale-95
                             group/button relative overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                                   -translate-x-full group-hover/button:translate-x-full 
                                   transition-transform duration-700"></span>
                    <span className="relative">Send Prescription</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prescription Modal */}
      {showPrescriptionModal && selectedPatient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn">
            <div className="sticky top-0 bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 
                          border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Send Prescription</h2>
              <button
                onClick={() => setShowPrescriptionModal(false)}
                className="p-1 rounded-full hover:bg-gray-200 transition-all duration-300
                         hover:rotate-90 active:scale-90"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-b">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <Image
                    src={DEFAULT_AVATAR}
                    alt={selectedPatient.patient_name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedPatient.patient_name}</h3>
                  <p className="text-sm text-gray-600">{formatTime(selectedPatient.start_time)} • {selectedPatient.date}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Medicines</label>
                <div className="space-y-3">
                  {prescriptionData.medicines.map((medicine, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg animate-slide-in-right"
                    >
                      <span className="flex-1 text-sm text-gray-800">{medicine}</span>
                      <button
                        onClick={() => handleRemoveMedicine(index)}
                        className="p-1 hover:bg-red-100 rounded-full transition-colors"
                      >
                        <X size={16} className="text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mt-3">
                  <input
                    type="text"
                    value={prescriptionData.newMedicine}
                    onChange={(e) => setPrescriptionData({
                      ...prescriptionData,
                      newMedicine: e.target.value
                    })}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddMedicine()}
                    placeholder="e.g., Paracetamol 500mg - 1+0+1"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg
                             focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleAddMedicine}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg
                             hover:bg-blue-700 transform hover:scale-105 active:scale-95
                             transition-all duration-300"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  value={prescriptionData.notes}
                  onChange={(e) => setPrescriptionData({
                    ...prescriptionData,
                    notes: e.target.value
                  })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-blue-500
                           resize-none"
                  placeholder="Any special instructions for the patient..."
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t
                          flex items-center justify-end gap-3">
              <button
                onClick={() => setShowPrescriptionModal(false)}
                className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 
                         font-medium rounded-lg transition-all duration-300
                         hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitPrescription}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 
                         hover:from-blue-700 hover:to-blue-800
                         text-white font-medium rounded-lg transition-all duration-300 
                         shadow-sm hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Send Prescription
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
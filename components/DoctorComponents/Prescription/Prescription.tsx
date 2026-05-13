"use client";

import { useState } from "react";
import { Plus, Trash2, ChevronLeft, Pill } from "lucide-react";

type Medicine = {
  name: string;
  diagnosis: string;
};

export default function Prescription() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { name: "", diagnosis: "" },
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", diagnosis: "" }]);
  };

  const removeMedicine = (index: number) => {
    if (medicines.length === 1) return;
    const newMedicines = medicines.filter((_, i) => i !== index);
    setMedicines(newMedicines);
  };

  const updateMedicine = (index: number, field: keyof Medicine, value: string) => {
    const newMedicines = [...medicines];
    newMedicines[index] = { ...newMedicines[index], [field]: value };
    setMedicines(newMedicines);
  };

  return (
    <div className="min-h-screen  py-4 px-4">
      {/* Header */}
      <div className="mb-4 animate-slide-down">
        <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900
                         transition-all duration-300 group">
          <ChevronLeft size={18} className="transform transition-transform duration-300
                                          group-hover:-translate-x-1" />
          <span className="text-sm font-medium">Prescription</span>
        </button>
      </div>

      <div className="mx-auto ">
        <div className=" rounded-2xl overflow-hidden
                      animate-fade-in-up">
          
          {/* Patient Information */}
          <div className="p-5 border-b border-gray-100 animate-fade-in animation-delay-100">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              Patient Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Patient Name
                </label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                           transition-all duration-300 hover:border-gray-400
                           placeholder:text-gray-400"
                  placeholder="Patient Name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Age
                  </label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                             transition-all duration-300 hover:border-gray-400
                             placeholder:text-gray-400"
                    placeholder="Age"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Consultation Date
                  </label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                             transition-all duration-300 hover:border-gray-400
                             placeholder:text-gray-400"
                    placeholder="mm/dd/yyyy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Diagnosis */}
          <div className="p-5 border-b border-gray-100 animate-fade-in animation-delay-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              </div>
              <h2 className="text-base font-semibold text-gray-900">Diagnosis</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Chief Complaint
                </label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                           transition-all duration-300 hover:border-gray-400
                           placeholder:text-gray-400"
                  placeholder="e.g. chest pain"
                />
              </div>

              <div className="relative">
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Clinical Diagnosis
                </label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                           transition-all duration-300 hover:border-gray-400
                           placeholder:text-gray-400"
                  placeholder="Enter Diagnosis..."
                />
                
             
              </div>
            </div>
          </div>

          {/* Prescription */}
          <div className="p-5 border-b border-gray-100 mt-8 animate-fade-in animation-delay-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
                  <Pill size={12} className="text-blue-600" />
                </div>
                <h2 className="text-base font-semibold text-gray-900">Prescription</h2>
              </div>

              <button
                onClick={addMedicine}
                className="flex items-center gap-1.5 bg-[#0B8AD9] hover:bg-[#0976BD] 
                         text-white px-3.5 py-1.5 rounded-lg text-xs font-medium 
                         transition-all duration-300 shadow-sm hover:shadow-md
                         transform hover:scale-105 active:scale-95 group"
              >
                <Plus size={14} className="transform transition-transform duration-300
                                         group-hover:rotate-90" />
                Add
              </button>
            </div>

            <div className="space-y-3">
              {medicines.map((med, index) => (
                <div
                  key={index}
                  className="relative group animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200
                                transition-all duration-300 hover:shadow-md hover:border-gray-300">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Medicine Name
                      </label>
                      <input
                        type="text"
                        value={med.name}
                        onChange={(e) => updateMedicine(index, "name", e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                                 transition-all duration-300 bg-white hover:border-gray-400
                                 placeholder:text-gray-400"
                        placeholder="e.g. Amlodipine"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Clinical Diagnosis
                      </label>
                      <input
                        type="text"
                        value={med.diagnosis}
                        onChange={(e) => updateMedicine(index, "diagnosis", e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                                 transition-all duration-300 bg-white hover:border-gray-400
                                 placeholder:text-gray-400"
                        placeholder="Enter Diagnosis..."
                      />
                    </div>
                  </div>

                  {medicines.length > 1 && (
                    <button
                      onClick={() => removeMedicine(index)}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 
                               text-white p-1.5 rounded-full 
                               opacity-0 group-hover:opacity-100 
                               transition-all duration-300 shadow-md hover:shadow-lg
                               transform hover:scale-110 active:scale-90 hover:rotate-90"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Additional Instruction */}
          <div className="p-5 border-b border-gray-100 animate-fade-in animation-delay-400">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              Additional Instruction
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Advice & Precautions
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                           resize-none transition-all duration-300 hover:border-gray-400
                           placeholder:text-gray-400"
                  placeholder="Enter Advice..."
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Follow-up date
                </label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                           transition-all duration-300 hover:border-gray-400
                           placeholder:text-gray-400"
                  placeholder="mm/dd/yyyy"
                />
              </div>
            </div>
          </div>

          {/* Referral */}
          <div className="p-5 animate-fade-in animation-delay-500">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Refer a Doctor/Specialist
                </label>
                <select className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                                 bg-white transition-all duration-300 hover:border-gray-400
                                 appearance-none cursor-pointer
                                 text-gray-500">
                  <option value="">Choose a Doctor</option>
                  <option value="dr-a">Dr. Ahammed Ali</option>
                  <option value="dr-b">Dr. Sumaiya Khan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Refer a Hospital
                </label>
                <select className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none 
                                 bg-white transition-all duration-300 hover:border-gray-400
                                 appearance-none cursor-pointer
                                 text-gray-500">
                  <option value="">Choose a hospital</option>
                  <option value="h1">Square Hospital</option>
                  <option value="h2">Evercare Hospital</option>
                  <option value="h3">United Hospital</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-5 pt-3 flex gap-3 animate-fade-in animation-delay-600">
            <button className="flex-1 bg-white hover:bg-gray-50 text-[#0B8AD9] border-2 border-[#0B8AD9]
                             font-medium py-3 rounded-lg text-sm
                             transition-all duration-300 shadow-sm hover:shadow-md
                             transform hover:scale-[1.02] active:scale-95">
              Send to Patient
            </button>

            <button className="flex-1 bg-[#0B8AD9] hover:bg-[#0976BD] text-white 
                             font-medium py-3 rounded-lg text-sm
                             transition-all duration-300 shadow-md hover:shadow-lg
                             transform hover:scale-[1.02] active:scale-95
                             relative overflow-hidden group">
              <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                             -translate-x-full group-hover:translate-x-full 
                             transition-transform duration-700"></span>
              <span className="relative">Send to Pharmacy</span>
            </button>
          </div>
        </div>
      </div>


      
    </div>
  );
}

"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

type Medicine = {
  name: string;
  strength: string;
  diagnosis: string;
};

export default function Prescription() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { name: "", strength: "", diagnosis: "" },
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", strength: "", diagnosis: "" }]);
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
    <div className="min-h-screen bg-gray-50/50 py-8 px-4">
      <div className="mx-auto max-w-9xl">
        <div className="bg-white shadow-sm rounded-xl border overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <h1 className="text-2xl md:text-3xl font-bold">Prescription</h1>
          </div>

          <div className="p-6 md:p-10 space-y-10">
            {/* ======================= */}
            {/*   PATIENT INFORMATION   */}
            {/* ======================= */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                Patient Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Patient name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Consultation Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Age"
                  />
                </div>
              </div>
            </div>

            {/* ======================= */}
            {/*         DIAGNOSIS         */}
            {/* ======================= */}
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 flex items-center gap-2">
                <span className="text-amber-600 text-2xl">•</span>
                Diagnosis
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Chief Complaint
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g. chest pain"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Clinical Diagnosis
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter Diagnosis..."
                  />
                </div>
              </div>
            </div>

            {/* ======================= */}
            {/*       PRESCRIPTION        */}
            {/* ======================= */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <span className="text-emerald-600 text-2xl">•</span>
                  Prescription
                </h2>

                <button
                  onClick={addMedicine}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-5">
                {medicines.map((med, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-gray-50 rounded-xl border relative group"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Medicine Name
                      </label>
                      <input
                        type="text"
                        value={med.name}
                        onChange={(e) => updateMedicine(index, "name", e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g. Amlodipine"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Strength / Dose
                      </label>
                      <input
                        type="text"
                        value={med.strength}
                        onChange={(e) => updateMedicine(index, "strength", e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g. 5mg 1 tab BD"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Clinical Diagnosis
                      </label>
                      <input
                        type="text"
                        value={med.diagnosis}
                        onChange={(e) => updateMedicine(index, "diagnosis", e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter Diagnosis..."
                      />
                    </div>

                    {medicines.length > 1 && (
                      <button
                        onClick={() => removeMedicine(index)}
                        className="absolute -top-3 -right-3 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ======================= */}
            {/*   ADDITIONAL INSTRUCTION   */}
            {/* ======================= */}
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                Additional Instruction
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Advice & Precautions
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    placeholder="Enter Advice..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Follow-up date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ======================= */}
            {/*        REFERRAL           */}
            {/* ======================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Refer a Doctor / Specialist
                </label>
                <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option value="">Choose Doctor</option>
                  <option value="dr-a">Dr. Ahammed Ali</option>
                  <option value="dr-b">Dr. Sumaiya Khan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Choose a hospital
                </label>
                <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option value="">Choose a hospital</option>
                  <option value="h1">Square Hospital</option>
                  <option value="h2">Evercare Hospital</option>
                  <option value="h3">United Hospital</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 rounded-lg transition-colors shadow-md">
                Send to Patient
              </button>

              <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3.5 rounded-lg transition-colors shadow-md">
                Send to Pharmacy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
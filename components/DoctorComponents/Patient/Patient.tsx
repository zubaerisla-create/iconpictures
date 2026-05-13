"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Patient() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    medicalHistory: true,
    consultation: true,
    prescription: true,
    doctorsNote: true,
    bloodTest: false,
    regularCheckup: false,
  });

  const [expandedPatients, setExpandedPatients] = useState<Record<string, boolean>>({
    patient1: false,
    patient2: false,
    patient3: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const togglePatient = (patient: string) => {
    setExpandedPatients((prev) => ({ ...prev, [patient]: !prev[patient] }));
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-4 px-4">
      <div className=" mx-auto space-y-3 animate-fade-in">
        {/* Main Patient Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden
                      transform transition-all duration-500 hover:shadow-xl
                      animate-slide-in-down">
          {/* Patient Header - Collapsible */}
          <button
            onClick={() => toggleSection("header")}
            className="w-full bg-white px-4 py-3 flex items-center justify-between
                     hover:bg-gray-50 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden 
                            ring-2 ring-gray-200 shadow-sm
                            transform transition-all duration-500
                            group-hover:scale-110 group-hover:ring-4 group-hover:ring-blue-300">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                  alt="Sarah Johnson"
                  fill
                  className="object-cover transform transition-transform duration-700
                           group-hover:scale-110"
                />
              </div>
              <div className="text-left">
                <h1 className="text-base font-semibold text-gray-900
                             transform transition-all duration-300
                             group-hover:text-blue-600">
                  Sarah Johnson
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">34 Years Old</p>
              </div>
            </div>
            <ChevronUp 
              size={20} 
              className="text-gray-400 transform transition-all duration-300
                       group-hover:text-blue-600 group-hover:scale-110" 
            />
          </button>

          {/* Content Sections */}
          <div className="border-t border-gray-100">
            {/* Medical History Section */}
            <div className="border-b border-gray-100 animate-fade-in-up animation-delay-100">
              <button
                onClick={() => toggleSection("medicalHistory")}
                className="w-full px-4 py-3 flex items-center justify-between
                         hover:bg-gray-50 transition-all duration-300 group"
              >
                <h3 className="text-sm font-medium text-gray-700
                             group-hover:text-blue-600 transition-colors duration-300">
                  Medical History
                </h3>
                {expandedSections.medicalHistory ? (
                  <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600 
                                                 transform transition-all duration-300 group-hover:scale-110" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                   transform transition-all duration-300 group-hover:scale-110" />
                )}
              </button>

              {expandedSections.medicalHistory && (
                <div className="px-4 pb-4 animate-expand-down">
                  <div className="bg-white rounded-lg border border-gray-200 p-3
                                transform transition-all duration-300 hover:shadow-md hover:scale-[1.01]
                                group/card">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center 
                                    flex-shrink-0 transform transition-all duration-300
                                    group-hover/card:scale-110 group-hover/card:bg-blue-200">
                        <Image
                          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                          alt="Mrs. Sahana"
                          width={36}
                          height={36}
                          className="rounded-full h-10 w-10"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 leading-tight">
                          Mrs. Sahana
                        </p>
                        <p className="text-[10px] text-gray-500 leading-tight mt-0.5">
                          MBBS, BCS (Health), FCPS (Pediatrics)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Consultation Date Section */}
            <div className="border-b border-gray-100 animate-fade-in-up animation-delay-200">
              <button
                onClick={() => toggleSection("consultation")}
                className="w-full px-4 py-3 flex items-center justify-between
                         hover:bg-gray-50 transition-all duration-300 group"
              >
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    <h3 className="text-sm font-medium text-gray-700
                                 group-hover:text-blue-600 transition-colors duration-300">
                      Consultation Date
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 ml-3">12 August, 2020</p>
                </div>
                {expandedSections.consultation ? (
                  <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                   transform transition-all duration-300 group-hover:scale-110" />
                )}
              </button>

              {expandedSections.consultation && (
                <div className="px-4 pb-4 space-y-3 animate-expand-down">
                  {/* Prescription Summary */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                      <h4 className="text-xs font-medium text-gray-700">Prescription Summary</h4>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 border border-blue-100
                                  transform transition-all duration-300 hover:shadow-md">
                      <ul className="space-y-1.5">
                        {["Amoxicillin 500mg", "Napa 500mg", "Pentonic 500mg", "Sargel 500mg"].map((med, idx) => (
                          <li 
                            key={idx}
                            className="flex items-center gap-2 text-xs text-gray-700
                                     animate-fade-in-left"
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <div className="w-1 h-1 bg-blue-500 rounded-full flex-shrink-0"></div>
                            <span>{med}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Doctor's Note */}
                  <div>
                    <h4 className="text-xs font-medium text-gray-700 mb-2">Doctor's Note</h4>
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 text-xs text-gray-600 leading-relaxed
                                  transform transition-all duration-300 hover:shadow-md hover:bg-gray-100">
                      Patient shows mild symptoms but overall condition is stable. Advised to rest, stay hydrated, and continue prescribed medication. Follow up if symptoms persist.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Medical History - Blood Test */}
            <div className="border-b border-gray-100 animate-fade-in-up animation-delay-300">
              <button
                onClick={() => toggleSection("bloodTest")}
                className="w-full px-4 py-3 flex items-center justify-between
                         hover:bg-gray-50 transition-all duration-300 group"
              >
                <div className="text-left flex-1">
                  <h3 className="text-sm font-medium text-gray-700
                               group-hover:text-blue-600 transition-colors duration-300">
                    Medical History
                  </h3>
                </div>
                {expandedSections.bloodTest ? (
                  <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                   transform transition-all duration-300 group-hover:scale-110" />
                )}
              </button>

              {expandedSections.bloodTest && (
                <div className="px-4 pb-4 animate-expand-down">
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-100
                                transform transition-all duration-300 hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Blood Taste Result</p>
                        <p className="text-xs text-gray-600 mt-0.5">All Normal</p>
                      </div>
                      <span className="text-[10px] text-gray-500 whitespace-nowrap">Nov 18, 2025</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Medical History - Regular Checkup */}
            <div className="animate-fade-in-up animation-delay-400">
              <button
                onClick={() => toggleSection("regularCheckup")}
                className="w-full px-4 py-3 flex items-center justify-between
                         hover:bg-gray-50 transition-all duration-300 group"
              >
                <div className="text-left flex-1">
                  <h3 className="text-sm font-medium text-gray-700
                               group-hover:text-blue-600 transition-colors duration-300">
                    Medical History
                  </h3>
                </div>
                {expandedSections.regularCheckup ? (
                  <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                   transform transition-all duration-300 group-hover:scale-110" />
                )}
              </button>

              {expandedSections.regularCheckup && (
                <div className="px-4 pb-4 animate-expand-down">
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-100
                                transform transition-all duration-300 hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Regular Checkup</p>
                        <p className="text-xs text-gray-600 mt-0.5">Blood Pressure Stable</p>
                      </div>
                      <span className="text-[10px] text-gray-500 whitespace-nowrap">Nov 20, 2025</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Other Patients List */}
        <div className="space-y-2 animate-fade-in-up animation-delay-500">
          {/* Kathryn Murphy */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden
                        transform transition-all duration-500 hover:shadow-xl
                        animate-scale-in">
            <button
              onClick={() => togglePatient("patient1")}
              className="w-full px-4 py-3 flex items-center justify-between
                       hover:bg-gray-50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center 
                              text-orange-600 font-semibold text-sm
                              transform transition-all duration-500
                              group-hover:scale-110 group-hover:bg-orange-200
                              shadow-sm">
                  K
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900
                               group-hover:text-blue-600 transition-colors duration-300">
                    Kathryn Murphy
                  </p>
                  <p className="text-xs text-gray-500">28 year old</p>
                </div>
              </div>
              {expandedPatients.patient1 ? (
                <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                               transform transition-all duration-300 group-hover:scale-110" />
              ) : (
                <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
              )}
            </button>
          </div>

          {/* Albert Flores */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden
                        transform transition-all duration-500 hover:shadow-xl
                        animate-scale-in animation-delay-100">
            <button
              onClick={() => togglePatient("patient2")}
              className="w-full px-4 py-3 flex items-center justify-between
                       hover:bg-gray-50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden
                              ring-2 ring-gray-200 shadow-sm
                              transform transition-all duration-500
                              group-hover:scale-110 group-hover:ring-4 group-hover:ring-blue-300">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                    alt="Albert Flores"
                    fill
                    className="object-cover transform transition-transform duration-700
                             group-hover:scale-110"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900
                               group-hover:text-blue-600 transition-colors duration-300">
                    Albert Flores
                  </p>
                  <p className="text-xs text-gray-500">25 year old</p>
                </div>
              </div>
              {expandedPatients.patient2 ? (
                <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                               transform transition-all duration-300 group-hover:scale-110" />
              ) : (
                <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
              )}
            </button>
          </div>

          {/* Cody Fisher */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden
                        transform transition-all duration-500 hover:shadow-xl
                        animate-scale-in animation-delay-200">
            <button
              onClick={() => togglePatient("patient3")}
              className="w-full px-4 py-3 flex items-center justify-between
                       hover:bg-gray-50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden
                              ring-2 ring-gray-200 shadow-sm
                              transform transition-all duration-500
                              group-hover:scale-110 group-hover:ring-4 group-hover:ring-blue-300">
                  <Image
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
                    alt="Cody Fisher"
                    fill
                    className="object-cover transform transition-transform duration-700
                             group-hover:scale-110"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900
                               group-hover:text-blue-600 transition-colors duration-300">
                    Cody Fisher
                  </p>
                  <p className="text-xs text-gray-500">25 year old</p>
                </div>
              </div>
              {expandedPatients.patient3 ? (
                <ChevronUp size={18} className="text-gray-400 group-hover:text-blue-600
                                               transform transition-all duration-300 group-hover:scale-110" />
              ) : (
                <ChevronDown size={18} className="text-gray-400 group-hover:text-blue-600
                                                 transform transition-all duration-300 group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes expandDown {
          from {
            opacity: 0;
            max-height: 0;
            transform: scaleY(0.95);
          }
          to {
            opacity: 1;
            max-height: 500px;
            transform: scaleY(1);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 0.4s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animate-slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animate-expand-down {
          animation: expandDown 0.4s ease-out;
          transform-origin: top;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
        }
      `}</style> */}
    </div>
  );
}

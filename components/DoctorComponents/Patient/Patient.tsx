// app/patients/[id]/page.tsx    or    components/PatientProfile.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Calendar, FileText, Activity, User } from "lucide-react";

export default function Patient() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    medicalHistory: true,
    consultation: true,
    prescription: true,
    doctorsNote: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-9xl mx-auto space-y-6">
        {/* Main Patient Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Patient Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/40 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                  alt="Sarah Johnson"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Sarah Johnson</h1>
                <p className="text-blue-100 mt-1 flex items-center gap-2">
                  <User size={16} />
                  34 Years Old
                </p>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="divide-y divide-gray-100">
            {/* Medical History */}
            <Section
              title="Medical History"
              icon={<Activity size={18} />}
              isOpen={expandedSections.medicalHistory}
              onToggle={() => toggleSection("medicalHistory")}
            >
              <div className="space-y-4">
                <div className="bg-blue-50/60 p-4 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                      Dr
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Mrs. Sahana, FCPS(Pediatrics), BCS(Health)</p>
                      <p className="text-sm text-gray-600">MBBS (Health) (Pediatrics)</p>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Consultation Date & Prescription */}
            <Section
              title="Consultation Date"
              subtitle="12 August, 2020"
              icon={<Calendar size={18} />}
              isOpen={expandedSections.consultation}
              onToggle={() => toggleSection("consultation")}
            >
              <div className="space-y-5">
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Prescription Summary</h4>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm space-y-2">
                    <ul className="list-disc list-inside text-gray-800">
                      <li>Amoxicillin 500mg</li>
                      <li>Napa 500mg</li>
                      <li>Pentonic 500mg</li>
                      <li>Sargel 500mg</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Doctor's Note</h4>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-700 text-sm">
                    Patient shows mild symptoms but overall condition is stable. Advised to rest, stay hydrated, and continue prescribed medication. Follow up if symptoms persist.
                  </div>
                </div>
              </div>
            </Section>

            {/* Recent Medical Entries */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <FileText size={18} className="text-blue-600" />
                <h3 className="font-medium">Recent Records</h3>
              </div>

              <div className="space-y-3">
                <RecordItem
                  title="Blood Test Result"
                  subtitle="All Normal"
                  date="Nov 18, 2025"
                />
                <RecordItem
                  title="Regular Checkup"
                  subtitle="Blood Pressure Stable"
                  date="Nov 20, 2025"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Other Patients List (sidebar style) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Other Patients</h2>
          <div className="space-y-3">
            <PatientListItem name="Kathryn Murphy" age={28} />
            <PatientListItem name="Albert Flores" age={25} />
            <PatientListItem name="Cody Fisher" age={25} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Section Component (Accordion style) */
function Section({
  title,
  subtitle,
  icon,
  children,
  isOpen,
  onToggle,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="p-6">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          {icon && <div className="text-blue-600">{icon}</div>}
          <div>
            <h3 className="font-medium text-gray-900">{title}</h3>
            {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
          </div>
        </div>
        {isOpen ? (
          <ChevronUp size={20} className="text-gray-500" />
        ) : (
          <ChevronDown size={20} className="text-gray-500" />
        )}
      </button>

      {isOpen && <div className="mt-5">{children}</div>}
    </div>
  );
}

/* Simple Record Item */
function RecordItem({ title, subtitle, date }: { title: string; subtitle: string; date: string }) {
  return (
    <div className="flex justify-between items-start bg-gray-50 p-4 rounded-lg border border-gray-100">
      <div>
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      <span className="text-xs text-gray-500 whitespace-nowrap">{date}</span>
    </div>
  );
}

/* Patient List Item */
function PatientListItem({ name, age }: { name: string; age: number }) {
  return (
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border-b last:border-none">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-gray-900">{name}</p>
          <p className="text-sm text-gray-600">{age} years old</p>
        </div>
      </div>
      <span className="text-gray-400">→</span>
    </div>
  );
}
// app/patient-drafts/page.tsx
"use client";

import { useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";

export default function PatientDraftsPage() {
  const [selectedDraft, setSelectedDraft] = useState<number | null>(null);
  const [editedName, setEditedName] = useState("");
  const [editedNotes, setEditedNotes] = useState("");

  const drafts = [
    {
      date: "29 October, 2025",
      patientName: "Parker",
      hiddenNotes:
        "Patient appears anxious; consider screening for underlying stress or anxiety disorder during next consultation",
    },
    {
      date: "25 October, 2025",
      patientName: "Parker",
      hiddenNotes:
        "Patient appears anxious; consider screening for underlying stress or anxiety disorder during next consultation",
    },
  ];

  const openEditModal = (index: number) => {
    setSelectedDraft(index);
    setEditedName(drafts[index].patientName);
    setEditedNotes(drafts[index].hiddenNotes);
  };

  const closeModal = () => {
    setSelectedDraft(null);
  };

  const handleSave = () => {
    // Here you can later implement real save logic (API call, state update, etc.)
    console.log("Saved:", { name: editedName, notes: editedNotes });
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/hospital-partner/setting">
            <button className="text-gray-700 hover:text-gray-900">
              <ArrowLeft size={26} strokeWidth={2.5} />
            </button>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Patient Drafts</h1>
        </div>

        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-medium">
          ZM
        </div>
      </div>

      {/* Drafts List */}
      <div className="px-4 pt-6 space-y-6 max-w-9xl mx-auto">
        {drafts.map((draft, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
          >
            {/* Date header */}
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-base font-medium text-gray-900">
                  {draft.date}
                </span>
                <span className="text-sm text-gray-500">{draft.date}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Patient Name
                </label>
                <input
                  type="text"
                  defaultValue={draft.patientName}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Hidden Notes
                </label>
                <textarea
                  rows={4}
                  defaultValue={draft.hiddenNotes}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  readOnly
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => openEditModal(index)}
                  className="flex-1 py-3 px-6 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                  Edit
                </button>
                <button className="flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors active:scale-[0.98]">
                  Publish
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ────────────────────────────────────────────────
          EDIT MODAL – matches your screenshot
      ──────────────────────────────────────────────── */}
      {selectedDraft !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="relative px-6 pt-5 pb-3 border-b border-gray-100">
              <button
                onClick={closeModal}
                className="absolute right-5 top-5 text-gray-500 hover:text-gray-800 transition-colors"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl font-semibold text-center text-gray-900">
                Edit Draft
              </h2>
            </div>

            {/* Form Content */}
            <div className="px-6 pt-6 pb-8 space-y-6">
              {/* Patient Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient Name
                </label>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                  placeholder="Patient Name"
                />
              </div>

              {/* Hidden Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hidden Notes
                </label>
                <textarea
                  rows={6}
                  value={editedNotes}
                  onChange={(e) => setEditedNotes(e.target.value)}
                  className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-base"
                  placeholder="Type your notes here..."
                />
              </div>

              {/* Done Button */}
              <button
                onClick={handleSave}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg rounded-xl transition-colors active:scale-[0.98]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

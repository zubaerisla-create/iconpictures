// app/patient-drafts/page.tsx
"use client";

import { useState } from "react";
import { ArrowLeft, X, Calendar, FileText, Trash2, Check } from "lucide-react";
import Link from "next/link";

interface Draft {
  id: number;
  date: string;
  patientName: string;
  hiddenNotes: string;
}

export default function PatientDraftsPage() {
  const [selectedDraft, setSelectedDraft] = useState<number | null>(null);
  const [editedName, setEditedName] = useState("");
  const [editedNotes, setEditedNotes] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState<number | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [publishingId, setPublishingId] = useState<number | null>(null);

  const [drafts, setDrafts] = useState<Draft[]>([
    {
      id: 1,
      date: "29 October, 2025",
      patientName: "Parker",
      hiddenNotes:
        "Patient appears anxious; consider screening for underlying stress or anxiety disorder during next consultation",
    },
    {
      id: 2,
      date: "25 October, 2025",
      patientName: "Parker",
      hiddenNotes:
        "Patient appears anxious; consider screening for underlying stress or anxiety disorder during next consultation",
    },
  ]);

  const openEditModal = (index: number) => {
    setSelectedDraft(index);
    setEditedName(drafts[index].patientName);
    setEditedNotes(drafts[index].hiddenNotes);
  };

  const closeModal = () => {
    setSelectedDraft(null);
  };

  const handleSave = () => {
    if (selectedDraft !== null) {
      const newDrafts = [...drafts];
      newDrafts[selectedDraft] = {
        ...newDrafts[selectedDraft],
        patientName: editedName,
        hiddenNotes: editedNotes
      };
      setDrafts(newDrafts);
      setShowSuccessModal(true);
      setTimeout(() => {
        setShowSuccessModal(false);
        closeModal();
      }, 1500);
    }
  };

  const handlePublish = (id: number) => {
    setPublishingId(id);
    setTimeout(() => {
      setDrafts(drafts.filter(d => d.id !== id));
      setPublishingId(null);
    }, 1000);
  };

  const handleDelete = (id: number) => {
    setDrafts(drafts.filter(d => d.id !== id));
    setShowDeleteModal(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3 animate-slideRight">
          <Link href="/doctor/setting">
            <button className="text-gray-700 hover:text-gray-900 transition-all duration-200 hover:scale-110 active:scale-95">
              <ArrowLeft size={26} strokeWidth={2.5} />
            </button>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Patient Drafts</h1>
        </div>

        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 animate-slideLeft">
          ZM
        </div>
      </div>

      {/* Empty State */}
      {drafts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-4 animate-fadeIn">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <FileText size={64} className="text-gray-300" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Drafts Yet</h3>
          <p className="text-gray-600 text-center">Your patient drafts will appear here</p>
        </div>
      )}

      {/* Drafts List */}
      <div className="px-4 pt-6 space-y-6 max-w-9xl mx-auto">
        {drafts.map((draft, index) => (
          <div
            key={draft.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transform transition-all duration-300 hover:shadow-md animate-slideUp"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Date header */}
            <div className="px-5 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-blue-600" />
                  <span className="text-base font-semibold text-gray-900">
                    {draft.date}
                  </span>
                </div>
                <button
                  onClick={() => setShowDeleteModal(draft.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-all duration-200 active:scale-90 group"
                >
                  <Trash2 size={18} className="text-gray-400 group-hover:text-red-600 transition-colors" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-5">
              <div className="transform transition-all duration-200 hover:translate-x-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Patient Name
                </label>
                <input
                  type="text"
                  value={draft.patientName}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  readOnly
                />
              </div>

              <div className="transform transition-all duration-200 hover:translate-x-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Hidden Notes
                </label>
                <textarea
                  rows={4}
                  value={draft.hiddenNotes}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                  readOnly
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => openEditModal(index)}
                  className="flex-1 py-3.5 px-6 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 transition-all duration-200 active:scale-95"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handlePublish(draft.id)}
                  disabled={publishingId === draft.id}
                  className="flex-1 py-3.5 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {publishingId === draft.id ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    'Publish'
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-scaleIn">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Trash2 size={32} className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Delete Draft?</h3>
              <p className="text-gray-600 mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 py-3 px-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleDelete(showDeleteModal)}
                  className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-200 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {selectedDraft !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleIn">
            {/* Header */}
            <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
              <button
                onClick={closeModal}
                className="absolute right-5 top-5 text-gray-500 hover:text-gray-800 transition-all duration-200 p-2 hover:bg-white/80 rounded-full active:scale-90"
              >
                <X size={24} />
              </button>
              <h2 className="text-2xl font-bold text-center text-gray-900 pr-8">
                Edit Draft
              </h2>
            </div>

            {/* Form Content */}
            <div className="px-6 pt-6 pb-8 space-y-6">
              {/* Patient Name */}
              <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  Patient Name
                </label>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full px-4 py-4 bg-white border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base transition-all duration-200"
                  placeholder="Patient Name"
                />
              </div>

              {/* Hidden Notes */}
              <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  Hidden Notes
                </label>
                <textarea
                  rows={6}
                  value={editedNotes}
                  onChange={(e) => setEditedNotes(e.target.value)}
                  className="w-full px-4 py-4 bg-white border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-base transition-all duration-200"
                  placeholder="Type your notes here..."
                />
              </div>

              {/* Done Button */}
              <button
                onClick={handleSave}
                disabled={!editedName.trim() || !editedNotes.trim()}
                className={`w-full py-4 font-bold text-lg rounded-xl transition-all duration-300 active:scale-95 shadow-lg ${
                  editedName.trim() && editedNotes.trim()
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center animate-scaleIn max-w-sm">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Check size={40} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Saved!</h3>
            <p className="text-gray-600">Draft updated successfully</p>
          </div>
        </div>
      )}

    </div>
  );
}

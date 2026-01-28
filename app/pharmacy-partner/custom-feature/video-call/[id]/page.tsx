"use client";

import { useRouter } from "next/navigation";
import { Phone, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, Camera, MoreHorizontal, X, NotebookPen } from "lucide-react";
import { useState } from "react";

export default function VideoCallPage() {
  const router = useRouter();

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [showNotesModal, setShowNotesModal] = useState(false);

  // Form state (you can later connect to real backend / localStorage / context)
  const [patientName, setPatientName] = useState("David Smith");
  const [notesType, setNotesType] = useState("");
  const [hiddenNotes, setHiddenNotes] = useState("");

  const handleEndCall = () => {
    router.back();
  };

  const handlePublish = () => {
    // TODO: Save notes logic here (API call, context, etc.)
    console.log("Publishing notes:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
    // Optionally clear form or show toast
  };

  const handleDraft = () => {
    // TODO: Save as draft
    console.log("Saved as draft:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
  };

  return (
    <div className="relative h-screen w-screen bg-black overflow-hidden">
      {/* SIMPLE BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-black">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(#ffffff10 1px, transparent 1px), linear-gradient(90deg, #ffffff10 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="text-6xl mb-6">📹</div>
          <div className="text-2xl font-semibold">David Smith</div>
          <div className="text-gray-300 mt-2">Audio Call • 04:52</div>
          <div className="mt-6 text-sm text-gray-400 bg-black/30 px-4 py-2 rounded-full">
            Connected • Good connection
          </div>
        </div>
      </div>

      {/* Self preview */}
      <div className="absolute top-4 right-4 z-20 w-44 h-56 sm:w-64 sm:h-80 rounded-2xl overflow-hidden border-2 border-white/30 shadow-2xl">
        <div className="w-full h-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-5xl mb-4">👨‍⚕️</div>
            <div className="font-medium">Dr. You</div>
          </div>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded">
          You
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-5 sm:gap-8 bg-black/60 backdrop-blur-md px-6 sm:px-10 py-4 rounded-full border border-white/20 shadow-2xl">
        {/* Note / More button → opens modal */}
        <button
          onClick={() => setShowNotesModal(true)}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <NotebookPen size={24} className="text-white" />
        </button>

        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-4 rounded-full ${micOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"} transition-colors`}
        >
          {micOn ? <Mic size={28} className="text-white" /> : <MicOff size={28} className="text-white" />}
        </button>

        <button
          onClick={handleEndCall}
          className="p-5 rounded-full bg-red-600 hover:bg-red-700 transition-colors shadow-lg"
        >
          <Phone size={32} className="text-white rotate-135" />
        </button>

        <button
          onClick={() => setVideoOn(!videoOn)}
          className={`p-4 rounded-full ${videoOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"} transition-colors`}
        >
          {videoOn ? <Video size={28} className="text-white" /> : <VideoOff size={28} className="text-white" />}
        </button>

        <button
          onClick={() => setSpeakerOn(!speakerOn)}
          className={`p-3 rounded-full ${speakerOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"} transition-colors`}
        >
          {speakerOn ? <Volume2 size={24} className="text-white" /> : <VolumeX size={24} className="text-white" />}
        </button>

        <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <Camera size={24} className="text-white" />
        </button>
      </div>

      {/* Top bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-black/60 backdrop-blur-md px-6 py-2 rounded-full text-white text-sm border border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>David Smith • Audio Call • 04:52</span>
        </div>
      </div>

      {/* ── Notes Modal ── */}
      {showNotesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Add Notes</h2>
              <button
                onClick={() => setShowNotesModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-6">
              {/* Patient Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Patient Name"
                />
              </div>

              {/* Type of Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type Of Notes</label>
                <input
                  type="text"
                  value={notesType}
                  onChange={(e) => setNotesType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Type"
                />
              </div>

              {/* Hidden Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hidden Notes</label>
                <textarea
                  value={hiddenNotes}
                  onChange={(e) => setHiddenNotes(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  placeholder="Drafts"
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50">
              <button
                onClick={handleDraft}
                className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition-colors"
              >
                Drafts
              </button>
              <button
                onClick={handlePublish}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
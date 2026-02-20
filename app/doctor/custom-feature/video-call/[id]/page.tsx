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

  // Form state
  const [patientName, setPatientName] = useState("David Smith");
  const [notesType, setNotesType] = useState("");
  const [hiddenNotes, setHiddenNotes] = useState("");


  const handleEndCall = () => {
    router.back();
  };

  const handlePublish = () => {
    console.log("Publishing notes:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
  };

  const handleDraft = () => {
    console.log("Saved as draft:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
  };

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* ANIMATED BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-black">
        {/* Animated grid */}
        <div
          className="absolute inset-0 opacity-20 animate-grid-flow"
          style={{
            backgroundImage: `linear-gradient(#ffffff10 1px, transparent 1px), linear-gradient(90deg, #ffffff10 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>

        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow"></div>

        {/* Center content with animations */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="text-6xl mb-6 animate-bounce-gentle">📹</div>
          <div className="text-2xl font-semibold animate-fade-in animation-delay-200">David Smith</div>
          <div className="text-gray-300 mt-2 animate-fade-in animation-delay-400">Audio Call • 04:52</div>
          <div className="mt-6 text-sm text-gray-400 bg-black/30 px-4 py-2 rounded-full
                        animate-fade-in animation-delay-600
                        border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-ring"></div>
              <span>Connected • Good connection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Self preview with advanced animations */}
      <div className="absolute top-4 right-4 z-20 w-44 h-56 sm:w-64 sm:h-80 rounded-2xl overflow-hidden 
                    border-2 border-white/30 shadow-2xl
                    animate-slide-in-right
                    transform transition-all duration-500 hover:scale-105 hover:rotate-2
                    hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]
                    group cursor-pointer">
        <div className="w-full h-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center
                      relative overflow-hidden">
          {/* Animated shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                        -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <div className="text-center text-white relative z-10">
            <div className="text-5xl mb-4 transform transition-transform duration-500 
                          group-hover:scale-110 group-hover:rotate-12">👨‍⚕️</div>
            <div className="font-medium">Dr. You</div>
          </div>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded
                      backdrop-blur-sm border border-white/20">
          You
        </div>
      </div>

      {/* Bottom controls with stagger animation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 
                    flex items-center gap-5 sm:gap-8 
                    bg-black/60 backdrop-blur-md px-6 sm:px-10 py-4 
                    rounded-full border border-white/20 shadow-2xl
                    animate-slide-in-up">
        
        {/* Note button */}
        <button
          onClick={() => setShowNotesModal(true)}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 
                   transition-all duration-300
                   hover:scale-110 hover:rotate-12 active:scale-95
                   group/note
                   animate-fade-in animation-delay-100"
        >
          <NotebookPen size={24} className="text-white transform transition-transform duration-300
                                           group-hover/note:scale-110" />
        </button>

        {/* Mic button */}
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-4 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   animate-fade-in animation-delay-200
                   ${micOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700 animate-pulse-subtle"}`}
        >
          {micOn ? 
            <Mic size={28} className="text-white" /> : 
            <MicOff size={28} className="text-white animate-shake" />
          }
        </button>

        {/* End call button - with special animation */}
        <button
          onClick={handleEndCall}
          className="p-5 rounded-full bg-red-600 hover:bg-red-700 
                   transition-all duration-300 shadow-lg
                   hover:scale-125 active:scale-95
                   hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]
                   group/end
                   animate-fade-in animation-delay-300
                   relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 scale-0 group-hover/end:scale-100 
                        transition-transform duration-500 rounded-full"></div>
          <Phone size={32} className="text-white rotate-135 relative z-10
                                     transform transition-transform duration-300
                                     group-hover/end:rotate-[225deg]" />
        </button>

        {/* Video button */}
        <button
          onClick={() => setVideoOn(!videoOn)}
          className={`p-4 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   animate-fade-in animation-delay-400
                   ${videoOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700 animate-pulse-subtle"}`}
        >
          {videoOn ? 
            <Video size={28} className="text-white" /> : 
            <VideoOff size={28} className="text-white animate-shake" />
          }
        </button>

        {/* Speaker button */}
        <button
          onClick={() => setSpeakerOn(!speakerOn)}
          className={`p-3 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   animate-fade-in animation-delay-500
                   ${speakerOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700 animate-pulse-subtle"}`}
        >
          {speakerOn ? 
            <Volume2 size={24} className="text-white" /> : 
            <VolumeX size={24} className="text-white animate-shake" />
          }
        </button>

        {/* Camera button */}
        <button 
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 
                   transition-all duration-300
                   hover:scale-110 hover:-rotate-12 active:scale-95
                   animate-fade-in animation-delay-600">
          <Camera size={24} className="text-white" />
        </button>
      </div>

      {/* Top bar with slide animation */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 
                    bg-black/60 backdrop-blur-md px-6 py-2 rounded-full 
                    text-white text-sm border border-white/10
                    animate-slide-in-down
                    hover:bg-black/70 transition-all duration-300">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-ring"></div>
          <span>David Smith • Audio Call • 04:52</span>
        </div>
      </div>

      {/* ── Notes Modal with advanced animations ── */}
      {showNotesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center 
                      bg-black/60 backdrop-blur-sm p-4
                      animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden
                        animate-scale-in
                        transform transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b
                          bg-gradient-to-r from-blue-50 to-purple-50">
              <h2 className="text-xl font-semibold text-gray-900 animate-fade-in-left">
                Add Notes
              </h2>
              <button
                onClick={() => setShowNotesModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300
                         hover:rotate-90 active:scale-90"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-6">
              {/* Patient Name */}
              <div className="animate-fade-in-up animation-delay-100">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Patient Name
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           transition-all duration-300 hover:border-blue-400"
                  placeholder="Patient Name"
                />
              </div>

              {/* Type of Notes */}
              <div className="animate-fade-in-up animation-delay-200">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type Of Notes
                </label>
                <input
                  type="text"
                  value={notesType}
                  onChange={(e) => setNotesType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           transition-all duration-300 hover:border-blue-400"
                  placeholder="Type"
                />
              </div>

              {/* Hidden Notes */}
              <div className="animate-fade-in-up animation-delay-300">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hidden Notes
                </label>
                <textarea
                  value={hiddenNotes}
                  onChange={(e) => setHiddenNotes(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                           resize-none transition-all duration-300 hover:border-blue-400"
                  placeholder="Drafts"
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50
                          animate-fade-in-up animation-delay-400">
              <button
                onClick={handleDraft}
                className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 
                         font-medium rounded-lg transition-all duration-300
                         hover:scale-105 active:scale-95 hover:shadow-md
                         group/draft"
              >
                <span className="inline-block transform transition-transform duration-300
                               group-hover/draft:-rotate-12">📝</span>
                {" "}Drafts
              </button>
              <button
                onClick={handlePublish}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 
                         hover:from-blue-700 hover:to-blue-800
                         text-white font-medium rounded-lg transition-all duration-300 
                         shadow-sm hover:shadow-xl
                         hover:scale-105 active:scale-95
                         group/publish relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/20 transform -skew-x-12 
                               -translate-x-full group-hover/publish:translate-x-full 
                               transition-transform duration-700"></span>
                <span className="relative">Publish</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
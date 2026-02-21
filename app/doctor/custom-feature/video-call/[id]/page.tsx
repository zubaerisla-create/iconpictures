// app/doctor/custom-feature/video-call/[id]/page.tsx
"use client";

import { useRouter, useParams } from "next/navigation";
import { Phone, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, Camera, X, NotebookPen, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useAppSelector } from "@/lib/store/hooks";
import { useGetConsultationQuery, useStartCallMutation, useUpdateConsultationStatusMutation } from "@/lib/store/slices/consultationsApiSlice";

export default function VideoCallPage() {
  const router = useRouter();
  const params = useParams();
  const appointmentId = params.id as string;
  const { user } = useAppSelector((state) => state.auth);

  // Fetch consultation details
  const { data: consultation, isLoading: isLoadingConsultation } = useGetConsultationQuery(appointmentId, {
    skip: !appointmentId,
  });

  // Update status mutation
  const [updateStatus, { isLoading: isUpdating }] = useUpdateConsultationStatusMutation();

  // Start call mutation
  const [startCall] = useStartCallMutation();

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [showEndCallModal, setShowEndCallModal] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callActive, setCallActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state for notes
  const [patientName, setPatientName] = useState("");
  const [notesType, setNotesType] = useState("");
  const [hiddenNotes, setHiddenNotes] = useState("");

  // Update patient name when consultation loads
  useEffect(() => {
    if (consultation) {
      setPatientName(consultation.patient_name);
    }
  }, [consultation]);

  // Start call timer
  useEffect(() => {
    if (callActive) {
      const timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [callActive]);

  // Start call when page loads
  useEffect(() => {
    const initCall = async () => {
      if (!consultation || callActive) return;
      
      try {
        setError(null);
        await startCall({
          consultationId: appointmentId,
          body: { call_type: consultation.consultation_type }
        }).unwrap();
        setCallActive(true);
        console.log('Call started successfully');
      } catch (error: any) {
        console.error("Failed to start call:", error);
        setError(error?.data?.message || 'Failed to start call');
      }
    };

    initCall();
  }, [consultation, appointmentId, startCall, callActive]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = async () => {
    try {
      setError(null);
      await updateStatus({
        id: appointmentId,
        status: { status: 'COMPLETED' }
      }).unwrap();
      setShowEndCallModal(true);
    } catch (error: any) {
      console.error("Failed to end call:", error);
      setError(error?.data?.message || 'Failed to end call');
    }
  };

  const handlePublish = () => {
    console.log("Publishing notes:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
  };

  const handleDraft = () => {
    console.log("Saved as draft:", { patientName, notesType, hiddenNotes });
    setShowNotesModal(false);
  };

  const handleReturnToDashboard = () => {
    router.push('/doctor');
  };

  if (isLoadingConsultation) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white">Connecting to call...</p>
        </div>
      </div>
    );
  }

  const patientName_ = consultation?.patient_name || "Patient";
  const callType = consultation?.consultation_type || 'VIDEO';

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Error Message */}
      {error && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-50
                      bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg
                      animate-slideDown">
          <div className="flex items-center gap-2">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Remote Video (Main) - In production, this would be Agora remote video */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-8xl mb-6 animate-bounce-gentle">
              {callType === 'VIDEO' ? '📹' : '🎤'}
            </div>
            <h2 className="text-3xl font-semibold mb-2">{patientName_}</h2>
            <p className="text-gray-400 mb-4">
              {callActive ? 'Call in progress...' : 'Connecting...'}
            </p>
            <div className="flex items-center justify-center gap-2 text-sm bg-white/10 px-4 py-2 rounded-full">
              <div className={`w-2 h-2 ${callActive ? 'bg-green-500' : 'bg-yellow-500'} rounded-full animate-pulse`}></div>
              <span>{callActive ? 'Connected' : 'Connecting'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Self preview */}
      <div className="absolute top-4 right-4 z-20 w-48 h-64 sm:w-56 sm:h-72 rounded-2xl overflow-hidden 
                    border-2 border-white/30 shadow-2xl
                    animate-slide-in-right
                    transform transition-all duration-500 hover:scale-105 hover:rotate-2
                    group cursor-pointer bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-5xl mb-2">👨‍⚕️</div>
            <p className="text-sm">You</p>
            {!videoOn && <p className="text-xs text-gray-400 mt-1">Camera off</p>}
          </div>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded
                      backdrop-blur-sm border border-white/20">
          You {!micOn && '(Muted)'}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 
                    flex items-center gap-4 sm:gap-6 
                    bg-black/60 backdrop-blur-md px-5 sm:px-8 py-3 sm:py-4 
                    rounded-full border border-white/20 shadow-2xl
                    animate-slide-in-up">
        
        {/* Note button */}
        <button
          onClick={() => setShowNotesModal(true)}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 
                   transition-all duration-300
                   hover:scale-110 hover:rotate-12 active:scale-95
                   group/note"
        >
          <NotebookPen size={22} className="text-white" />
        </button>

        {/* Mic button */}
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-4 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   ${micOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"}`}
        >
          {micOn ? <Mic size={26} className="text-white" /> : <MicOff size={26} className="text-white" />}
        </button>

        {/* End call button */}
        <button
          onClick={handleEndCall}
          disabled={isUpdating}
          className="p-5 rounded-full bg-red-600 hover:bg-red-700 
                   transition-all duration-300 shadow-lg
                   hover:scale-125 active:scale-95
                   hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]
                   group/end disabled:opacity-50 disabled:cursor-not-allowed
                   relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 scale-0 group-hover/end:scale-100 
                        transition-transform duration-500 rounded-full"></div>
          <Phone size={30} className="text-white rotate-135 relative z-10" />
        </button>

        {/* Video button */}
        <button
          onClick={() => setVideoOn(!videoOn)}
          className={`p-4 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   ${videoOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"}`}
        >
          {videoOn ? <Video size={26} className="text-white" /> : <VideoOff size={26} className="text-white" />}
        </button>

        {/* Speaker button */}
        <button
          onClick={() => setSpeakerOn(!speakerOn)}
          className={`p-3 rounded-full transition-all duration-300
                   hover:scale-110 active:scale-95
                   ${speakerOn ? "bg-white/10 hover:bg-white/20" : "bg-red-600 hover:bg-red-700"}`}
        >
          {speakerOn ? <Volume2 size={22} className="text-white" /> : <VolumeX size={22} className="text-white" />}
        </button>
      </div>

      {/* Top bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 
                    bg-black/60 backdrop-blur-md px-6 py-2 rounded-full 
                    text-white text-sm border border-white/10
                    animate-slide-in-down">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full animate-pulse
                        ${callActive ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
          <span>
            {patientName_} • {callType === 'VIDEO' ? 'Video Call' : 'Audio Call'} • {formatDuration(callDuration)}
          </span>
        </div>
      </div>

      {/* Notes Modal */}
      {showNotesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center 
                      bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
              <h2 className="text-xl font-semibold text-gray-900">Add Notes</h2>
              <button
                onClick={() => setShowNotesModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-all duration-300
                         hover:rotate-90 active:scale-90"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Patient Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type Of Notes</label>
                <input
                  type="text"
                  value={notesType}
                  onChange={(e) => setNotesType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Prescription, Follow-up"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hidden Notes</label>
                <textarea
                  value={hiddenNotes}
                  onChange={(e) => setHiddenNotes(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 
                           resize-none"
                  placeholder="Private notes for yourself..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50">
              <button
                onClick={handleDraft}
                className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 
                         font-medium rounded-lg transition-all duration-300
                         hover:scale-105 active:scale-95 group/draft"
              >
                <span>📝 Drafts</span>
              </button>
              <button
                onClick={handlePublish}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 
                         hover:from-blue-700 hover:to-blue-800
                         text-white font-medium rounded-lg transition-all duration-300 
                         shadow-sm hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End Call Confirmation Modal */}
      {showEndCallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center 
                      bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn">
            <div className="p-6 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <Phone size={32} className="text-green-600 rotate-135" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Call Ended</h3>
              <p className="text-gray-600 mb-6">
                Your consultation with {patientName} has been completed.
                <br />
                <span className="text-sm text-gray-500 mt-2 block">
                  Duration: {formatDuration(callDuration)}
                </span>
              </p>
              <button
                onClick={handleReturnToDashboard}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 
                         hover:from-blue-700 hover:to-blue-800
                         text-white font-semibold py-3 px-6 rounded-lg
                         transition-all duration-300 hover:scale-[1.02] active:scale-98
                         shadow-lg hover:shadow-xl"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
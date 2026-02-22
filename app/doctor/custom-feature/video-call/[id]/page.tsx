// app/doctor/custom-feature/video-call/[id]/page.tsx
"use client";

import { useRouter, useParams } from "next/navigation";
import { Phone, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, Camera, X, NotebookPen, AlertCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useGetConsultationQuery, useUpdateConsultationStatusMutation, useStartCallMutation } from "@/lib/store/slices/consultationsApiSlice";
import { useAppSelector } from "@/lib/store/hooks";

// Helper to format time
const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

// Helper to convert UTC time to local time
const convertUTCToLocal = (dateStr: string, timeStr: string): Date => {
  // Create date string in UTC
  const utcDateStr = `${dateStr}T${timeStr}Z`; // Adding Z indicates UTC
  const utcDate = new Date(utcDateStr);
  return utcDate; // This will be converted to local time automatically
};

// Helper to check if current time is within consultation window (with timezone fix)
const isWithinConsultationTime = (date: string, startTime: string, endTime: string): boolean => {
  const now = new Date();
  
  // Convert UTC times to local
  const startDateTime = convertUTCToLocal(date, startTime);
  let endDateTime = convertUTCToLocal(date, endTime);
  
  // If end time is less than start time, it means it crosses midnight in UTC
  if (endDateTime < startDateTime) {
    endDateTime.setDate(endDateTime.getDate() + 1);
  }
  
  console.log('Current time:', now.toString());
  console.log('Start time (local):', startDateTime.toString());
  console.log('End time (local):', endDateTime.toString());
  console.log('Is within:', now >= startDateTime && now <= endDateTime);
  
  return now >= startDateTime && now <= endDateTime;
};

// Helper to get time until consultation (with timezone fix)
const getTimeUntilConsultation = (date: string, startTime: string): string => {
  const now = new Date();
  const startDateTime = convertUTCToLocal(date, startTime);
  
  const diffMs = startDateTime.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 0) {
    return 'Started';
  }
  
  if (diffMins < 60) {
    return `${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
  } else {
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours} hour${hours !== 1 ? 's' : ''}${mins > 0 ? ` ${mins} min` : ''}`;
  }
};

// Helper to get time until consultation in detailed format
const getDetailedTimeUntilConsultation = (date: string, startTime: string): { hours: number; minutes: number; total: string } => {
  const now = new Date();
  const startDateTime = convertUTCToLocal(date, startTime);
  
  const diffMs = startDateTime.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 0) {
    return { hours: 0, minutes: 0, total: 'Started' };
  }
  
  const hours = Math.floor(diffMins / 60);
  const minutes = diffMins % 60;
  
  let total = '';
  if (hours > 0) {
    total += `${hours} hour${hours !== 1 ? 's' : ''}`;
  }
  if (minutes > 0) {
    total += `${hours > 0 ? ' ' : ''}${minutes} minute${minutes !== 1 ? 's' : ''}`;
  }
  
  return { hours, minutes, total };
};

export default function VideoCallPage() {
  const router = useRouter();
  const params = useParams();
  const appointmentId = params.id as string;
  const { user } = useAppSelector((state) => state.auth);

  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [showEndCallModal, setShowEndCallModal] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callActive, setCallActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [timeUntil, setTimeUntil] = useState<{ hours: number; minutes: number; total: string }>({ hours: 0, minutes: 0, total: '' });

  // Fetch consultation details
  const { data: consultation, isLoading: isLoadingConsultation, refetch } = useGetConsultationQuery(appointmentId, {
    skip: !appointmentId,
    pollingInterval: 10000, // Poll every 10 seconds to update countdown
  });

  // Update status mutation
  const [updateStatus, { isLoading: isUpdating }] = useUpdateConsultationStatusMutation();

  // Start call mutation
  const [startCall, { isLoading: isStartingCall }] = useStartCallMutation();

  // Form state for notes
  const [patientName, setPatientName] = useState("");
  const [notesType, setNotesType] = useState("");
  const [hiddenNotes, setHiddenNotes] = useState("");

  // Update countdown every second
  useEffect(() => {
    if (!consultation) return;
    
    const timer = setInterval(() => {
      const timeUntilDetailed = getDetailedTimeUntilConsultation(
        consultation.date,
        consultation.start_time
      );
      setTimeUntil(timeUntilDetailed);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [consultation]);

  // Update patient name and check time when consultation loads
  useEffect(() => {
    if (consultation) {
      setPatientName(consultation.patient_name);
      
      // Log times for debugging
      console.log('API Times:', {
        date: consultation.date,
        start: consultation.start_time,
        end: consultation.end_time
      });
      
      // Check if we're within consultation time
      const canStart = isWithinConsultationTime(
        consultation.date,
        consultation.start_time,
        consultation.end_time
      );
      
      console.log('Can start call:', canStart);
      
      if (canStart) {
        // Auto-start call if within time
        initCall();
      }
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
      
      // Handle the specific time error
      if (error?.data?.error?.includes('scheduled time')) {
        setError(error.data.error);
        
        // Retry every 10 seconds
        setTimeout(() => {
          setRetryCount(prev => prev + 1);
          refetch();
        }, 10000);
      } else {
        setError(error?.data?.message || 'Failed to start call');
      }
    }
  };

  const handleManualStart = () => {
    initCall();
  };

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
    router.push('/doctor/appointments');
  };

  if (isLoadingConsultation) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white">Loading consultation details...</p>
        </div>
      </div>
    );
  }

  if (!consultation) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-bold mb-2">Consultation Not Found</h2>
          <p className="text-gray-400 mb-6">The requested consultation could not be found.</p>
          <button
            onClick={() => router.back()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const patientName_ = consultation.patient_name;
  const callType = consultation.consultation_type;
  const canStartCall = isWithinConsultationTime(
    consultation.date,
    consultation.start_time,
    consultation.end_time
  );

  // Show local time for debugging
  const startTimeLocal = convertUTCToLocal(consultation.date, consultation.start_time);
  const endTimeLocal = convertUTCToLocal(consultation.date, consultation.end_time);

  // If not within consultation time, show waiting screen with countdown
  if (!canStartCall && !callActive) {
    return (
      <div className="h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center text-white max-w-md px-6">
          <div className="text-8xl mb-6 animate-bounce-gentle">
            <Clock size={80} className="mx-auto text-blue-500" />
          </div>
          
          <h2 className="text-3xl font-bold mb-3">Waiting for Consultation Time</h2>
          
          <div className="bg-gray-800/50 rounded-xl p-6 mb-6 border border-gray-700">
            <p className="text-xl mb-2 font-semibold">{patientName_}</p>
            
            {/* Time slot display */}
            <div className="flex justify-center gap-4 mb-4">
              <div className="text-center">
                <p className="text-sm text-gray-400">Starts at</p>
                <p className="text-2xl font-bold text-blue-500">
                  {startTimeLocal.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400">Ends at</p>
                <p className="text-2xl font-bold text-red-500">
                  {endTimeLocal.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            
            <p className="text-gray-400 mb-2">
              {consultation.date}
            </p>
            
            {/* Countdown display */}
            {timeUntil.total !== 'Started' && timeUntil.total !== '' && (
              <div className="bg-blue-600/20 rounded-lg p-6 border border-blue-500/30">
                <p className="text-blue-400 font-medium mb-3 text-lg">Call starts in:</p>
                <div className="flex justify-center gap-4">
                  {timeUntil.hours > 0 && (
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-500 animate-pulse">
                        {timeUntil.hours}
                      </div>
                      <div className="text-sm text-gray-400">Hours</div>
                    </div>
                  )}
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-500 animate-pulse">
                      {timeUntil.minutes}
                    </div>
                    <div className="text-sm text-gray-400">Minutes</div>
                  </div>
                </div>
                <p className="text-blue-400 mt-3 text-sm">
                  Total: {timeUntil.total}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-gray-400 text-sm">

              (You can only join during the scheduled time)
            </p>
            
            <button
              onClick={handleManualStart}
              disabled={isStartingCall}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600
                       text-white rounded-lg font-medium transition-colors"
            >
              {isStartingCall ? 'Checking...' : 'Check Again'}
            </button>
            
            <button
              onClick={() => router.back()}
              className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
            >
              Back to Appointments
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main call interface (when within consultation time)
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

      {/* Remote Video (Main) */}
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
          className={`p-3 rounded-full bg-white/10 hover:bg-white/20 
                   transition-all duration-300
                   hover:scale-110 active:scale-95
                   ${speakerOn ? "" : "bg-red-600 hover:bg-red-700"}`}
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
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
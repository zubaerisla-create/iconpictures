// app/doctor/custom-feature/chat/[id]/page.tsx
"use client";

import { ArrowLeft, Camera, Send } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";
import { useGetConsultationQuery, useGetOrCreateChatQuery, useListChatMessagesQuery, useSendMessageMutation } from "@/lib/store/slices/consultationsApiSlice";

// Mock data for fallback
const mockPatientData = {
  "1": {
    name: "David Smith",
    age: 15,
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  "2": {
    name: "John Doe",
    age: 32,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
};

// Mock messages for fallback
const mockMessages = [
  {
    id: 1,
    sender: "doctor",
    text: "Hello, how can I help you?",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "patient",
    text: "Hi Doctor, I've had a fever for the last 3 days.",
    time: "10:31 AM",
  },
  {
    id: 3,
    sender: "patient",
    text: "Can you suggest some medicine?",
    time: "10:31 AM",
  },
  {
    id: 4,
    sender: "doctor",
    text: "You can take paracetamol 500mg every 6 hours.",
    time: "10:32 AM",
  },
];

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const router = useRouter();
  const appointmentId = params.id as string;
  const { user } = useAppSelector((state) => state.auth);

  // Fetch consultation details
  const { data: consultation, isLoading: isLoadingConsultation } = useGetConsultationQuery(appointmentId, {
    skip: !appointmentId,
  });

  // Get or create chat conversation
  const { data: chatConversation, isLoading: isLoadingChat } = useGetOrCreateChatQuery(appointmentId, {
    skip: !appointmentId,
  });

  // List chat messages
  const { data: chatMessages, isLoading: isLoadingMessages, refetch: refetchMessages } = useListChatMessagesQuery(
    chatConversation?.id || '',
    { skip: !chatConversation?.id, pollingInterval: 3000 } // Poll every 3 seconds for new messages
  );

  // Send message mutation
  const [sendMessage, { isLoading: isSending }] = useSendMessageMutation();

  // Update messages when API data changes
  useEffect(() => {
    if (chatMessages && chatMessages.length > 0) {
      const formattedMessages = chatMessages.map((msg: any) => ({
        id: msg.id,
        sender: msg.sender === user?.id ? 'doctor' : 'patient',
        text: msg.content,
        time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }));
      setMessages(formattedMessages);
    } else {
      // Use mock messages for demo
      setMessages(mockMessages);
    }
  }, [chatMessages, user]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleBack = () => {
    router.back();
  };

  const handleSendMessage = async () => {
    if (message.trim() && chatConversation?.id) {
      try {
        // Optimistically add message
        const tempId = Date.now();
        setMessages(prev => [...prev, {
          id: tempId,
          sender: 'doctor',
          text: message,
          time: 'just now',
        }]);
        
        // Send to API
        await sendMessage({
          conversationId: chatConversation.id,
          content: message,
        }).unwrap();
        
        setMessage("");
        
        // Simulate patient typing and response (for demo)
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          // Add mock response
          setMessages(prev => [...prev, {
            id: Date.now() + 1,
            sender: 'patient',
            text: "Thank you doctor!",
            time: 'just now',
          }]);
        }, 2000);
        
      } catch (error) {
        console.error("Failed to send message:", error);
      }
    }
  };

  // Get patient info
  const getPatientInfo = () => {
    if (consultation) {
      return {
        name: consultation.patient_name,
        photoUrl: mockPatientData[appointmentId as keyof typeof mockPatientData]?.photoUrl || 
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      };
    }
    return mockPatientData[appointmentId as keyof typeof mockPatientData] || mockPatientData["1"];
  };

  const patient = getPatientInfo();
  const isLoading = isLoadingConsultation || isLoadingChat || isLoadingMessages;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header with animation */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm
                       animate-slide-down backdrop-blur-sm bg-white/95
                       sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300
                     hover:scale-110 active:scale-95
                     group"
          >
            <ArrowLeft size={20} className="text-gray-700 transform transition-transform duration-300
                                          group-hover:-translate-x-1" />
          </button>
          
          <div className="flex items-center gap-3 flex-1">
            {/* Avatar with animation */}
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden relative
                            ring-2 ring-blue-400 ring-offset-2
                            transform transition-all duration-300
                            hover:scale-110 hover:ring-4">
                <Image
                  src={patient.photoUrl}
                  alt={patient.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              {/* Online indicator with pulse */}
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 
                            rounded-full border-2 border-white
                            animate-pulse-scale"></div>
            </div>
            
            <div className="animate-fade-in-left animation-delay-100">
              <h2 className="font-semibold text-gray-900 text-sm">{patient.name}</h2>
              <div className="flex items-center gap-1.5 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-green-600 font-medium">Online</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat messages with stagger animation */}
      <main className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth">
        {messages.map((msg, index) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}
                      animate-message-appear`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === "patient" ? "flex-row-reverse" : "flex-row"}`}>
              {/* Avatar for doctor messages */}
              {msg.sender === "doctor" && (
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0
                              ring-2 ring-gray-200 transform transition-all duration-300
                              hover:scale-110 hover:ring-blue-300">
                  <Image
                    src={patient.photoUrl}
                    alt={patient.name}
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
              )}

              {/* Message bubble */}
              <div
                className={`px-4 py-2.5 rounded-2xl shadow-sm
                          transform transition-all duration-300 hover:shadow-md hover:scale-[1.02]
                          ${
                            msg.sender === "patient"
                              ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-sm"
                              : "bg-white text-gray-800 rounded-bl-sm border border-gray-200"
                          }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-1 ${msg.sender === "patient" ? "text-blue-100" : "text-gray-400"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="flex items-end gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-gray-200">
                <Image
                  src={patient.photoUrl}
                  alt={patient.name}
                  width={32}
                  height={32}
                  className="object-cover"
                />
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-gray-200">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce animation-delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce animation-delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Input bar with animation */}
      <footer className="bg-white border-t border-gray-200 px-4 py-3 shadow-lg
                       animate-slide-up backdrop-blur-sm bg-white/95">
        <div className="flex items-center gap-3">
          <button className="p-2.5 hover:bg-blue-50 rounded-full transition-all duration-300
                           hover:scale-110 active:scale-95 group">
            <Camera size={22} className="text-blue-600 transform transition-transform duration-300
                                       group-hover:rotate-12" />
          </button>

          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message"
              className="w-full px-4 py-2.5 bg-gray-100 rounded-full 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                       transition-all duration-300 text-sm
                       placeholder:text-gray-400"
            />
          </div>

          <button 
            onClick={handleSendMessage}
            disabled={!message.trim() || isSending}
            className={`p-2.5 rounded-full transition-all duration-300
                     transform hover:scale-110 active:scale-95
                     ${message.trim() 
                       ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg' 
                       : 'bg-gray-200 cursor-not-allowed'
                     }`}
          >
            <Send size={18} className={`transform transition-all duration-300
                                      ${message.trim() ? 'text-white translate-x-0' : 'text-gray-400 -translate-x-0.5'}`} />
          </button>
        </div>
      </footer>
    </div>
  );
}
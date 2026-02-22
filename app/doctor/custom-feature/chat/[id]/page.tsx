// app/doctor/custom-feature/chat/[id]/page.tsx
"use client";

import { ArrowLeft, Camera, Send, Wifi, WifiOff } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";
import { 
  useGetConsultationQuery, 
  useGetOrCreateChatQuery,
  useListChatMessagesQuery,
  Participant,
  ChatMessage
} from "@/lib/store/slices/consultationsApiSlice";

// Default avatar
const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80";

// Format time function
const formatMessageTime = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

interface Message {
  id: string;
  sender: 'doctor' | 'patient';
  text: string;
  time: string;
  timestamp: string;
  status?: 'sending' | 'sent' | 'error';
}

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [reconnectAttempt, setReconnectAttempt] = useState(0);
  const [patientInfo, setPatientInfo] = useState<{ name: string; id: string } | null>(null);
  const [isSending, setIsSending] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const router = useRouter();
  const appointmentId = params.id as string;
  const { user, accessToken } = useAppSelector((state) => state.auth);

  // Fetch consultation details
  const { data: consultation, isLoading: isLoadingConsultation } = useGetConsultationQuery(appointmentId, {
    skip: !appointmentId,
  });

  // Get or create chat conversation
  const { 
    data: chatConversation, 
    isLoading: isLoadingChat,
    error: chatError 
  } = useGetOrCreateChatQuery(appointmentId, {
    skip: !appointmentId,
  });

  // Fetch existing messages via REST API (GET only)
  const { 
    data: existingMessages, 
    isLoading: isLoadingMessages,
    refetch: refetchMessages
  } = useListChatMessagesQuery(
    chatConversation?.id || '',
    { 
      skip: !chatConversation?.id,
      pollingInterval: 3000, // Poll every 3 seconds for new messages
    }
  );

  // Extract patient info from conversation participants
  useEffect(() => {
    if (chatConversation?.participants) {
      const patient = chatConversation.participants.find((p: Participant) => p.role === 'PATIENT');
      if (patient) {
        setPatientInfo({
          name: patient.full_name,
          id: patient.id,
        });
      }
    }
  }, [chatConversation]);

  // Load existing messages from REST API
  useEffect(() => {
    if (existingMessages && existingMessages.length > 0) {
      console.log('Existing messages from REST:', existingMessages);
      
      const formattedMessages: Message[] = existingMessages.map((msg: ChatMessage) => ({
        id: msg.id,
        sender: msg.sender === user?.id ? 'doctor' : 'patient',
        text: msg.content,
        time: formatMessageTime(msg.created_at),
        timestamp: msg.created_at,
        status: 'sent',
      }));
      
      setMessages(formattedMessages.sort((a, b) => 
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      ));
    } else {
      setMessages([]);
    }
  }, [existingMessages, user]);

  // WebSocket connection function (for sending/receiving real-time messages)
  const connectWebSocket = useCallback(() => {
    if (!chatConversation?.id || !accessToken) return;

    try {
      // Close existing connection
      if (ws) {
        ws.close();
      }

      // Create WebSocket URL
      const wsUrl = `wss://api.mymedpal.wasikahmed.com/ws/chat/${chatConversation.id}/?token=${accessToken}`;
      console.log('Connecting to WebSocket:', wsUrl);
      
      const websocket = new WebSocket(wsUrl);

      websocket.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        setConnectionError(null);
        setReconnectAttempt(0);
      };

      websocket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('WebSocket message received:', data);
          
          // Handle different message formats
          let messageContent = '';
          let messageId = '';
          let messageTimestamp = '';
          let senderId = '';

          if (data.message) {
            messageContent = data.message;
          } else if (data.content) {
            messageContent = data.content;
          } else if (data.text) {
            messageContent = data.text;
          }

          if (data.id) {
            messageId = data.id;
          } else {
            messageId = Date.now().toString();
          }

          if (data.timestamp) {
            messageTimestamp = data.timestamp;
          } else if (data.created_at) {
            messageTimestamp = data.created_at;
          } else {
            messageTimestamp = new Date().toISOString();
          }

          if (data.sender) {
            senderId = data.sender;
          } else if (data.user) {
            senderId = data.user;
          } else if (data.sender_id) {
            senderId = data.sender_id;
          }

          if (messageContent) {
            // Determine if sender is doctor or patient
            const isFromDoctor = senderId === user?.id;
            
            const newMessage: Message = {
              id: messageId,
              sender: isFromDoctor ? 'doctor' : 'patient',
              text: messageContent,
              time: formatMessageTime(messageTimestamp),
              timestamp: messageTimestamp,
              status: 'sent',
            };
            
            setMessages(prev => {
              // Check if message already exists
              const exists = prev.some(m => m.id === newMessage.id);
              if (exists) return prev;
              
              return [...prev, newMessage].sort((a, b) => 
                new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
              );
            });

            // Refresh messages from REST to ensure consistency
            setTimeout(() => {
              refetchMessages();
            }, 500);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      websocket.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
        setConnectionError('Connection error. Trying to reconnect...');
      };

      websocket.onclose = (event) => {
        console.log('WebSocket closed:', event);
        setIsConnected(false);
        
        // Attempt to reconnect after 3 seconds (max 5 attempts)
        if (reconnectAttempt < 5) {
          setTimeout(() => {
            setReconnectAttempt(prev => prev + 1);
          }, 3000);
        } else {
          setConnectionError('Unable to connect. Please refresh the page.');
        }
      };

      setWs(websocket);
    } catch (error) {
      console.error('Error creating WebSocket:', error);
      setConnectionError('Failed to create connection');
    }
  }, [chatConversation?.id, accessToken, reconnectAttempt, user?.id, refetchMessages]);

  // Connect to WebSocket when conversation is available
  useEffect(() => {
    connectWebSocket();

    // Cleanup on unmount
    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, [connectWebSocket]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleBack = () => {
    router.back();
  };

  const handleSendMessage = () => {
    if (!message.trim() || !ws || !isConnected || isSending) return;

    const messageContent = message;
    const tempId = Date.now().toString();
    
    // Optimistically add message to UI (RIGHT SIDE - doctor's message)
    const tempMessage: Message = {
      id: tempId,
      sender: 'doctor',
      text: messageContent,
      time: 'just now',
      timestamp: new Date().toISOString(),
      status: 'sending',
    };

    setMessages(prev => [...prev, tempMessage]);
    setMessage("");
    setIsSending(true);

    // Prepare message for WebSocket
    const wsMessage = {
      message: messageContent,
      type: 'chat_message',
      timestamp: new Date().toISOString(),
    };

    // Send via WebSocket
    try {
      ws.send(JSON.stringify(wsMessage));
      console.log('Message sent via WebSocket:', wsMessage);
      
      // Update message status to sent after a short delay
      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempId ? { ...msg, status: 'sent' } : msg
          )
        );
        setIsSending(false);
        
        // Refresh messages to get the actual message from server
        refetchMessages();
      }, 500);
      
    } catch (error) {
      console.error('Error sending message:', error);
      // Mark message as error
      setMessages(prev => 
        prev.map(msg => 
          msg.id === tempId ? { ...msg, status: 'error' } : msg
        )
      );
      setIsSending(false);
    }
  };

  // Get display name
  const getDisplayName = (): string => {
    if (consultation) {
      return consultation.patient_name;
    }
    if (patientInfo) {
      return patientInfo.name;
    }
    return "Patient";
  };

  const isLoading = isLoadingConsultation || isLoadingChat || isLoadingMessages;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (!chatConversation) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600">Unable to load chat. Please try again.</p>
          <button
            onClick={handleBack}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const displayName = getDisplayName();

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm
                       animate-slide-down backdrop-blur-sm bg-white/95
                       sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300
                     hover:scale-110 active:scale-95 group"
          >
            <ArrowLeft size={20} className="text-gray-700 transform transition-transform duration-300
                                          group-hover:-translate-x-1" />
          </button>
          
          <div className="flex items-center gap-3 flex-1">
            {/* Avatar */}
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden relative
                            ring-2 ring-blue-400 ring-offset-2
                            transform transition-all duration-300
                            hover:scale-110 hover:ring-4">
                <Image
                  src={DEFAULT_AVATAR}
                  alt={displayName}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              {/* Connection status indicator */}
              <div className="absolute -bottom-0.5 -right-0.5">
                {isConnected ? (
                  <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white
                                animate-pulse-scale"></div>
                ) : (
                  <div className="w-3 h-3 bg-yellow-500 rounded-full border-2 border-white
                                animate-pulse"></div>
                )}
              </div>
            </div>
            
            <div className="animate-fade-in-left animation-delay-100 flex-1">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 text-sm">{displayName}</h2>
                {/* Connection status text */}
                <div className="flex items-center gap-1">
                  {isConnected ? (
                    <>
                      <Wifi size={12} className="text-green-500" />
                      <span className="text-xs text-green-600">Connected</span>
                    </>
                  ) : (
                    <>
                      <WifiOff size={12} className="text-yellow-500" />
                      <span className="text-xs text-yellow-600">Reconnecting...</span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-500">
                {consultation?.consultation_type === 'CHAT' ? 'Chat Consultation' : 'Consultation'}
              </p>
            </div>
          </div>
        </div>

        {/* Connection error message */}
        {connectionError && (
          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-xs text-red-600 text-center">{connectionError}</p>
          </div>
        )}
      </header>

      {/* Chat messages */}
      <main className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-sm">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "doctor" ? "justify-end" : "justify-start"}
                        animate-message-appear`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === "doctor" ? "flex-row-reverse" : "flex-row"}`}>
                {/* Avatar for patient messages (left side) */}
                {msg.sender === "patient" && (
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0
                                ring-2 ring-gray-200">
                    <Image
                      src={DEFAULT_AVATAR}
                      alt={displayName}
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                )}

                {/* Message bubble */}
                <div
                  className={`px-4 py-2.5 rounded-2xl shadow-sm relative
                            transform transition-all duration-300 hover:shadow-md hover:scale-[1.02]
                            ${
                              msg.sender === "doctor"
                                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-sm"
                                : "bg-white text-gray-800 rounded-bl-sm border border-gray-200"
                            }
                            ${msg.status === 'sending' ? 'opacity-70' : ''}
                            ${msg.status === 'error' ? 'border-red-300 bg-red-50' : ''}`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <p className={`text-[10px] ${msg.sender === "doctor" ? "text-blue-100" : "text-gray-400"}`}>
                      {msg.time}
                    </p>
                    {msg.status === 'sending' && (
                      <span className="text-[10px] text-gray-400 animate-pulse">Sending...</span>
                    )}
                    {msg.status === 'error' && (
                      <span className="text-[10px] text-red-500">Failed to send</span>
                    )}
                  </div>
                </div>

                {/* Avatar for doctor messages (right side) */}
                {msg.sender === "doctor" && (
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0
                                ring-2 ring-blue-200">
                    <Image
                      src={DEFAULT_AVATAR}
                      alt="You"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* Input bar */}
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
              disabled={!isConnected || isSending}
            />
          </div>

          <button 
            onClick={handleSendMessage}
            disabled={!message.trim() || !isConnected || isSending}
            className={`p-2.5 rounded-full transition-all duration-300
                     transform hover:scale-110 active:scale-95
                     ${message.trim() && isConnected && !isSending
                       ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg' 
                       : 'bg-gray-200 cursor-not-allowed'
                     }`}
          >
            <Send size={18} className={`transform transition-all duration-300
                                      ${message.trim() && isConnected && !isSending ? 'text-white translate-x-0' : 'text-gray-400 -translate-x-0.5'}`} />
          </button>
        </div>
        
        {/* Connection info */}
        <div className="mt-2 text-xs text-gray-400 text-center border-t border-gray-100 pt-2">
          {isConnected ? (
            <p className="text-green-600">● Connected as Doctor</p>
          ) : (
            <p className="text-yellow-600">● Connecting to chat server...</p>
          )}
        </div>
      </footer>
    </div>
  );
}
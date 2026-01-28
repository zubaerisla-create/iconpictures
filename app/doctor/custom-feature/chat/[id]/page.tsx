"use client";

import { ArrowLeft, Camera, Send } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

// Define the appointment data (you might want to fetch this from an API)
const appointmentsData = [
  {
    id: "1",
    name: "David Smith",
    age: 15,
    time: "11:00 AM",
    type: "Audio call",
    reason: "Regular Checkup, Blood Pressure",
    urgent: true,
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "2",
    name: "John Doe",
    age: 15,
    time: "11:00 AM",
    type: "Audio call",
    reason: "Regular Checkup, Blood Pressure",
    urgent: true,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
];

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [patient, setPatient] = useState<any>(null);
  const params = useParams();
  const router = useRouter();
  const appointmentId = params.id as string;

  useEffect(() => {
    // Find the patient based on the appointment ID
    const foundPatient = appointmentsData.find(appt => appt.id === appointmentId);
    setPatient(foundPatient || appointmentsData[0]);
  }, [appointmentId]);

  const handleBack = () => {
    router.back(); // Go back to previous page
    // OR router.push('/appointments'); // Navigate to specific page
  };

  const messages = [
    {
      id: 1,
      sender: "doctor",
      text: "Hello Bend",
      time: "just now",
    },
    {
      id: 2,
      sender: "patient",
      text: "Hi David villa",
      time: "just now",
    },
    {
      id: 3,
      sender: "patient",
      text: "I've had a fever for the last 3 days.",
      time: "1 min ago",
    },
    {
      id: 4,
      sender: "patient",
      text: "Can you suggest some medicine for me?",
      time: "1 min ago",
    },
    {
      id: 5,
      sender: "doctor",
      text: "Yes, sure.",
      time: "just now",
    },
    {
      id: 6,
      sender: "doctor",
      text: "You can take paracetamol / ibuprofen",
      time: "just now",
    },
    {
      id: 7,
      sender: "patient",
      text: "Okay Bend, thank you so much",
      time: "just now",
    },
    {
      id: 8,
      sender: "doctor",
      text: "You are most welcome",
      time: "just now",
    },
    {
      id: 9,
      sender: "doctor",
      text: "Here is your prescription",
      time: "just now",
    },
    {
      id: 10,
      sender: "doctor",
      isPrescription: true,
      prescription: [
        "1. Ibuprofen 100mg – 1 tab every 8 hrs for 3 days",
        "2. P-Alaxin 500mg – 1 tab every 2 hrs for 3 days",
        "3. Mixagrip 500mg – 1 tab every 8 hrs for 3 days",
      ],
      time: "just now",
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  if (!patient) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center gap-3 shadow-sm">
        <button 
          onClick={handleBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 overflow-hidden relative">
            <Image
              src={patient.photoUrl}
              alt={patient.name}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">{patient.name}</h2>
            <div className="flex items-center gap-2">
              <p className="text-xs text-green-600">Online</p>
              <span className="text-xs text-gray-500">•</span>
              <p className="text-xs text-gray-500">{patient.age} years old</p>
            </div>
          </div>
        </div>
      </header>

      {/* Chat messages */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}`}
          >
            {msg.isPrescription ? (
              <div className="max-w-[85%] bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
                <div className="bg-blue-600 text-white px-4 py-3">
                  <p className="font-medium">Here is your prescription</p>
                </div>
                <div className="p-4 space-y-3 text-gray-800">
                  {msg.prescription?.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-blue-600 font-medium">{idx + 1}.</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                  msg.sender === "patient"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-white text-gray-900 rounded-bl-none border border-gray-200"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <p className="text-xs mt-1 opacity-70 text-right">{msg.time}</p>
              </div>
            )}
          </div>
        ))}
      </main>

      {/* Input bar */}
      <footer className="bg-white border-t px-4 py-3 flex items-center gap-3">
        <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
          <Camera size={24} className="text-gray-600" />
        </button>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type message"
          className="flex-1 px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button 
          onClick={handleSendMessage}
          className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!message.trim()}
        >
          <Send size={20} />
        </button>
      </footer>
    </div>
  );
}
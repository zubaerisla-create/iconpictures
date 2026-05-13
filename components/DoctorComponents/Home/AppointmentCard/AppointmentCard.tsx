import { Phone, Video } from "lucide-react";
import Image from "next/image";

interface AppointmentCardProps {
  name: string;
  type: "Urgent" | "General";
  reason: string;
  time: string;
  age: string;
  gender: "male" | "female";
  callType: "Audio Call" | "Video Call";
  image?: string; 
}

function AppointmentCard({
  name,
  type,
  reason,
  time,
  age,
  gender,
  callType,
  image
}: AppointmentCardProps) {
  // Type badge color
  const typeColor = type === "Urgent" 
    ? "bg-red-100 text-red-600" 
    : "bg-green-100 text-green-600";

  // Call button styling
  const callButtonStyle = callType === "Audio Call"
    ? "bg-blue-500 hover:bg-blue-600"
    : "bg-blue-500 hover:bg-blue-600";

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 
                    transform transition-all duration-300 ease-out
                    hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
                    cursor-pointer group
                    animate-fade-in-scale">
      <div className="flex items-start justify-between gap-4">
        {/* Left Section - Avatar & Info */}
        <div className="flex items-start gap-3 flex-1">
          {/* Avatar with animation */}
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden 
                          transform transition-all duration-500
                          group-hover:scale-110 group-hover:rotate-6
                          ring-2 ring-transparent group-hover:ring-4 
                          group-hover:ring-blue-200">
              {image ? (
                <Image 
                  src={image} 
                  alt={name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className={`w-full h-full flex items-center justify-center text-white font-bold text-lg
                              ${gender === "female" ? "bg-pink-400" : "bg-blue-400"}`}>
                  {name.charAt(0)}
                </div>
              )}
            </div>
            {/* Online indicator with pulse */}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white
                          animate-pulse-ring"></div>
          </div>

          {/* Info Section */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-gray-900 
                           transform transition-all duration-300
                           group-hover:text-blue-600">
                {name}
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium
                              transform transition-all duration-300
                              group-hover:scale-110 ${typeColor}
                              ${type === "Urgent" ? "animate-pulse-subtle" : ""}`}>
                {type}
              </span>
            </div>
            
            <p className="text-gray-700 font-medium mb-1 
                        transition-colors duration-300
                        group-hover:text-gray-900">
              {reason}
            </p>
            
            <div className="flex items-center gap-1 text-sm text-gray-500
                          transition-colors duration-300
                          group-hover:text-gray-700">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
              <span>{age}</span>
            </div>
          </div>
        </div>

        {/* Right Section - Time & Call Button */}
        <div className="flex flex-col items-end gap-3">
          <span className="text-sm font-medium text-gray-600
                         transition-all duration-300
                         group-hover:text-gray-900 group-hover:font-semibold">
            {time}
          </span>
          
          {/* Call Button with animation */}
          <button className={`${callButtonStyle} text-white px-3 py-2 rounded-lg
                             flex items-center gap-2 text-sm font-medium
                             transform transition-all duration-300
                             hover:shadow-lg hover:scale-110
                             active:scale-95
                             group/button`}>
            {callType === "Audio Call" ? (
              <Phone size={16} className="transform transition-transform duration-300 
                                        group-hover/button:rotate-12 group-hover/button:scale-110" />
            ) : (
              <Video size={16} className="transform transition-transform duration-300 
                                        group-hover/button:scale-110" />
            )}
            <span className="whitespace-nowrap">{callType}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AppointmentCard;

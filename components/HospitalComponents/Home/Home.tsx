"use client"
import { 
  CheckCircle2, 
  Search, 
  ChevronRight,
  User,
  Clock,
  DollarSign,
  Stethoscope,
  Edit,
  Trash2,
  X
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState({
    name: "Dr. Sharahan",
    specialty: "Cardiologist",
    experience: "12 years",
    patients: "145",
    hospital: "Popular Medical College Hospital"
  });

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  // For demo — in real app you would save to backend/database
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Doctor information updated! (Demo)");
    closeEditModal();
  };

  // Stats Card Component
  const StatCard = ({
    icon,
    label,
    value,
    subValue,
    colored = false
  }: {
    icon: React.ReactNode;
    label: string;
    value: string;
    subValue?: string;
    colored?: boolean;
  }) => {
    // Define color schemes for different card types
    const getColorScheme = () => {
      if (label === "Patients") {
        return {
          bg: "bg-blue-50",
          icon: "bg-blue-500 text-white",
          gradient: "hover:from-blue-100 hover:to-blue-50"
        };
      } else if (label === "Appointment") {
        return {
          bg: "bg-teal-50",
          icon: "bg-teal-500 text-white",
          gradient: "hover:from-teal-100 hover:to-teal-50"
        };
      } else if (label === "Ratings") {
        return {
          bg: "bg-orange-50",
          icon: "bg-orange-500 text-white",
          gradient: "hover:from-orange-100 hover:to-orange-50"
        };
      } else if (label === "Earning") {
        return {
          bg: "bg-yellow-50",
          icon: "bg-yellow-500 text-white",
          gradient: "hover:from-yellow-100 hover:to-yellow-50"
        };
      }
      return {
        bg: "bg-gray-50",
        icon: "bg-gray-500 text-white",
        gradient: "hover:from-gray-100 hover:to-gray-50"
      };
    };
  
    const colors = getColorScheme();
  
    return (
      <div 
        className={`
          ${colors.bg} 
          rounded-xl p-5 
          transform transition-all duration-300 ease-out
          hover:scale-105 
          hover:shadow-2xl 
          hover:-translate-y-1
          cursor-pointer
          border border-transparent
          hover:border-white
          group
          bg-gradient-to-br ${colors.gradient}
        `}
      >
        <div className="flex items-center gap-3">
          <div 
            className={`
              p-3 rounded-lg ${colors.icon}
              transform transition-all duration-300
              group-hover:rotate-12 group-hover:scale-110
              shadow-md group-hover:shadow-xl
            `}
          >
            {icon}
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1 transition-colors duration-300 group-hover:text-gray-700">
              {label}
            </p>
            <p className="text-2xl font-bold text-gray-900 transition-all duration-300 group-hover:text-3xl">
              {value}
            </p>
            {subValue && (
              <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 transition-all duration-300 group-hover:text-yellow-500">
                <span className="inline-block transition-transform duration-300 group-hover:scale-125 group-hover:rotate-180">
                  ★
                </span> 
                {subValue}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Main Container */}
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Hero Section */}
        <Image
          src="/hospital.png"
          alt="hospitalHero"
          width={1200}
          height={400}
          className="w-full h-auto rounded-xl mb-8"
        />

        {/* Verification Banner */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-10">
          <div className="flex items-center gap-3 text-green-600 mb-2">
            <CheckCircle2 size={24} className="fill-green-100" />
            <h3 className="text-lg font-semibold text-gray-800">Verification Completed</h3>
          </div>
          <p className="text-gray-600">
            Your account is currently under verification. Once the verification is complete, you will be able to start work.
          </p>
        </div>

        {/* Stats Grid - You can add this section if needed */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Example stat cards - customize as needed */}
          <StatCard
            icon={<User size={24} />}
            label="Patients"
            value="145"
            colored={true}
          />
          <StatCard
            icon={<Clock size={24} />}
            label="Appointment"
            value="28"
            colored={true}
          />
          <StatCard
            icon={<Stethoscope size={24} />}
            label="Ratings"
            value="4.8"
            subValue="(120 reviews)"
            colored={true}
          />
          <StatCard
            icon={<DollarSign size={24} />}
            label="Earning"
            value="$2,450"
            colored={true}
          />
        </div>

        {/* Available Doctors Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Available Doctor</h2>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between gap-6 hover:bg-gray-50 transition-colors">
            {/* Doctor Info */}
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80"
                  alt="Dr. Sharahan"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">{selectedDoctor.name}</h3>
                <p className="text-teal-600 font-medium">{selectedDoctor.specialty}</p>
                <div className="text-sm text-gray-600 mt-1">
                  {selectedDoctor.patients} patients • {selectedDoctor.experience}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button 
                onClick={openEditModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-lg transition-colors font-medium"
              >
                <Edit size={18} />
                Edit
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg transition-colors font-medium">
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Edit Modal (Popup) - Fixed for large screens */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">Edit Doctor Information</h2>
              <button 
                onClick={closeEditModal}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={28} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Doctor Name
                </label>
                <input
                  type="text"
                  value={selectedDoctor.name}
                  onChange={(e) => setSelectedDoctor({...selectedDoctor, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Specialized/Department
                </label>
                <input
                  type="text"
                  value={selectedDoctor.specialty}
                  onChange={(e) => setSelectedDoctor({...selectedDoctor, specialty: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year Of Experience
                </label>
                <input
                  type="text"
                  value={selectedDoctor.experience}
                  onChange={(e) => setSelectedDoctor({...selectedDoctor, experience: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Hospital/ Clinic
                </label>
                <input
                  type="text"
                  value={selectedDoctor.hospital}
                  onChange={(e) => setSelectedDoctor({...selectedDoctor, hospital: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
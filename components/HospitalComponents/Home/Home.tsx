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

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Hero Section - same as before */}
        <div className="relative bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl overflow-hidden mb-10">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative px-8 py-12 md:py-16 lg:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                Complete Healthcare Digital Platform
              </h1>
              <p className="text-lg md:text-xl text-teal-50 mb-6">
                Book consultations, manage care, and make secure payments — all in one place.
              </p>
            </div>
            <div className="hidden md:block w-80 lg:w-96 flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e1b0a9d2d44f?w=800&auto=format&fit=crop&q=80"
                alt="Doctor with patient"
                className="rounded-xl shadow-2xl object-cover h-[380px] w-full"
              />
            </div>
          </div>
        </div>

        {/* Verification Banner - same */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-10">
          <div className="flex items-center gap-3 text-green-600 mb-2">
            <CheckCircle2 size={24} className="fill-green-100" />
            <h3 className="text-lg font-semibold text-gray-800">Verification Completed</h3>
          </div>
          <p className="text-gray-600">
            Your account is currently under verification. Once the verification is complete, you will be able to start work.
          </p>
        </div>

        {/* Stats Cards - same */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          <StatCard icon={<Stethoscope size={24} />} title="Total Doctor" value="20" color="bg-blue-50 text-blue-700" />
          <StatCard icon={<User size={24} />} title="Total Patients" value="23" color="bg-purple-50 text-purple-700" />
          <StatCard icon={<Clock size={24} />} title="Book Availability" value="4.9" color="bg-amber-50 text-amber-700" />
          <StatCard icon={<DollarSign size={24} />} title="Earning" value="$1290" color="bg-emerald-50 text-emerald-700" />
        </div>

        {/* Overview Section - same */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="All Doctors" className="w-full pl-12 pr-10 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Referral" className="w-full pl-12 pr-10 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>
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

      {/* Edit Modal (Popup) */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-1xl w-full max-h-[90vh] overflow-y-auto">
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

// StatCard component remains the same
function StatCard({
  icon,
  title,
  value,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} mb-4`}>
        {icon}
      </div>
      <h4 className="text-gray-600 font-medium mb-1">{title}</h4>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
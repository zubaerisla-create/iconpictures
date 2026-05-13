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
import { motion, AnimatePresence } from "framer-motion";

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

  // Stats Card Component with Framer Motion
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
      <motion.div 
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ 
          scale: 1.05,
          transition: { type: "spring", stiffness: 400, damping: 10 }
        }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            className={`
              p-3 rounded-lg ${colors.icon}
              shadow-md group-hover:shadow-xl
            `}
            whileHover={{ rotate: 12, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            {icon}
          </motion.div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1 transition-colors duration-300 group-hover:text-gray-700">
              {label}
            </p>
            <motion.p 
              className="text-2xl font-bold text-gray-900"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {value}
            </motion.p>
            {subValue && (
              <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 transition-all duration-300 group-hover:text-yellow-500">
                <motion.span 
                  className="inline-block"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                >
                  ★
                </motion.span> 
                {subValue}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // Container variants for staggered children animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 pb-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Main Container */}
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Hero Section with animation */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          <Image
            src="/hospital.png"
            alt="hospitalHero"
            width={1200}
            height={400}
            className="w-full h-auto rounded-xl mb-8"
          />
        </motion.div>

        {/* Verification Banner with animation */}
        <motion.div 
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ 
            scale: 1.01,
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
        >
          <div className="flex items-center gap-3 text-green-600 mb-2">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <CheckCircle2 size={24} className="fill-green-100" />
            </motion.div>
            <h3 className="text-lg font-semibold text-gray-800">Verification Completed</h3>
          </div>
          <p className="text-gray-600">
            Your account is currently under verification. Once the verification is complete, you will be able to start work.
          </p>
        </motion.div>

        {/* Stats Grid with staggered animations */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<User size={24} />}
              label="Patients"
              value="145"
              colored={true}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<Clock size={24} />}
              label="Appointment"
              value="28"
              colored={true}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<Stethoscope size={24} />}
              label="Ratings"
              value="4.8"
              subValue="(120 reviews)"
              colored={true}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<DollarSign size={24} />}
              label="Earning"
              value="$2,450"
              colored={true}
            />
          </motion.div>
        </motion.div>

        {/* Available Doctors Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Available Doctor</h2>

          <motion.div 
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between gap-6 hover:bg-gray-50 transition-colors"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            whileHover={{ 
              scale: 1.01,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            {/* Doctor Info */}
            <div className="flex items-center gap-5">
              <motion.div 
                className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0"
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80"
                  alt="Dr. Sharahan"
                  className="w-full h-full object-cover"
                />
              </motion.div>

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
              <motion.button 
                onClick={openEditModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-lg transition-colors font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit size={18} />
                Edit
              </motion.button>
              <motion.button 
                className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg transition-colors font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Trash2 size={18} />
                Delete
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Edit Modal (Popup) with Framer Motion */}
      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-800">Edit Doctor Information</h2>
                <motion.button 
                  onClick={closeEditModal}
                  className="text-gray-500 hover:text-gray-800"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={28} />
                </motion.button>
              </div>

              {/* Form */}
              <form onSubmit={handleSave} className="p-6 space-y-5">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Doctor Name
                  </label>
                  <input
                    type="text"
                    value={selectedDoctor.name}
                    onChange={(e) => setSelectedDoctor({...selectedDoctor, name: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Specialized/Department
                  </label>
                  <input
                    type="text"
                    value={selectedDoctor.specialty}
                    onChange={(e) => setSelectedDoctor({...selectedDoctor, specialty: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Year Of Experience
                  </label>
                  <input
                    type="text"
                    value={selectedDoctor.experience}
                    onChange={(e) => setSelectedDoctor({...selectedDoctor, experience: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Hospital/ Clinic
                  </label>
                  <input
                    type="text"
                    value={selectedDoctor.hospital}
                    onChange={(e) => setSelectedDoctor({...selectedDoctor, hospital: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </motion.div>

                <motion.div 
                  className="flex justify-end gap-3 pt-4 border-t"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <motion.button
                    type="button"
                    onClick={closeEditModal}
                    className="px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    className="px-6 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Save Changes
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

"use client"
import { useState } from 'react';
import { Search, Plus, Edit, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Management() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  // Sample doctor data (you can replace with real data from props/state)
  const doctors = [
    {
      id: 1,
      name: "Dr. Shara Jahan",
      specialty: "Cardiologist",
      experience: "12 years",
      patients: 145,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150",
    },
    {
      id: 2,
      name: "Dr. Ahmed Rahman",
      specialty: "Neurologist",
      experience: "8 years",
      patients: 92,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150",
    },
    {
      id: 3,
      name: "Dr. Nadia Islam",
      specialty: "Pediatrician",
      experience: "15 years",
      patients: 210,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
  ];

  const openEditModal = (doctor: any) => {
    setSelectedDoctor(doctor);
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setIsEditModalOpen(false);
    setSelectedDoctor(null);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const modalBackdropVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.2 }
    }
  };

  const modalContentVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      y: 20 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const inputFocusVariants = {
    focus: {
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  const buttonTapVariants = {
    tap: { scale: 0.95 }
  };

  return (
    <>
      {/* Search + Add Button */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.div 
            whileFocus="focus"
            variants={inputFocusVariants}
            className="relative flex-1 min-w-[280px]"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search Doctors"
              className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition"
            />
          </motion.div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap="tap"
            variants={buttonTapVariants}
            className="flex items-center justify-center gap-2 text-white px-6 py-2.5 rounded-lg hover:bg-blue-900 transition font-medium bg-[#0A7FCE] shadow-sm"
          >
            <Plus size={18} />
            Add Doctor
          </motion.button>
        </div>
      </motion.div>

      {/* Doctor Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {doctors.map((doctor) => (
          <motion.div
            key={doctor.id}
            variants={cardVariants}
            whileHover="hover"
            className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden"
          >
            <div className="p-6 flex items-start gap-5">
              {/* Avatar */}
              <motion.div 
                whileHover={{ rotate: 5 }}
                className="flex-shrink-0"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 border-2 border-teal-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg text-gray-900 truncate">
                  {doctor.name}
                </h3>
                <p className="text-teal-600 font-medium">{doctor.specialty}</p>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p>{doctor.experience}</p>
                  <p>{doctor.patients} patients</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="px-6 py-4 bg-gray-50/70 border-t border-gray-100 flex gap-3 justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => openEditModal(doctor)}
                className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
              >
                <Edit size={16} />
                Edit
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-md hover:bg-red-50 transition"
              >
                <Trash2 size={16} />
                Delete
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Edit Modal with Framer Motion */}
      <AnimatePresence>
        {isEditModalOpen && selectedDoctor && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <motion.div
              variants={modalBackdropVariants}
              className="absolute inset-0 bg-black/50"
              onClick={closeModal}
            />
            
            {/* Modal Container */}
            <motion.div
              variants={modalContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white p-6 border-b flex items-center justify-between z-10">
                <motion.h2 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl font-semibold text-gray-900"
                >
                  Edit Doctor Profile
                </motion.h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeModal}
                  className="p-1 rounded-full hover:bg-gray-100 transition"
                >
                  <X size={20} className="text-gray-600" />
                </motion.button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="flex justify-center"
                >
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-teal-100 shadow-sm">
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  <motion.div 
                    whileFocus="focus"
                    variants={inputFocusVariants}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Doctor Name
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedDoctor.name}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </motion.div>

                  <motion.div 
                    whileFocus="focus"
                    variants={inputFocusVariants}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Specialized/Department
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedDoctor.specialty}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </motion.div>

                  <motion.div 
                    whileFocus="focus"
                    variants={inputFocusVariants}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Year of Experience
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedDoctor.experience}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </motion.div>

                  <motion.div 
                    whileFocus="focus"
                    variants={inputFocusVariants}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Current Hospital/Clinic
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Clinic/Hospital Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t flex justify-end gap-3 z-10">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closeModal}
                  className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-medium"
                >
                  Save Changes
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

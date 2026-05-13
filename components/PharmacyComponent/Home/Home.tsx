"use client"
import { ArrowRight, History, Pill, PackageCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Home() {
  const router = useRouter();
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  const gradientHoverVariants = {
    hover: {
      background: [
        'linear-gradient(to right, #06b6d4, #14b8a6)',
        'linear-gradient(to right, #0891b2, #0d9488)',
        'linear-gradient(to right, #06b6d4, #14b8a6)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">
      <motion.div 
        className="mx-auto max-w-9xl space-y-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Balance Card */}
        <motion.div 
          variants={itemVariants}
          className="rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 p-6 text-white shadow-lg"
          whileHover="hover"
          variants={gradientHoverVariants}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">My Balance</p>
              <motion.p 
                className="mt-1 text-3xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                $12,000.00
              </motion.p>
            </div>

            <motion.button 
              onClick={()=>router.push("/pharmacy-partner/custom-feature/earning")}
              className="flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition hover:bg-white/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Withdraw Funds</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          variants={itemVariants}
          className="space-y-3"
        >
          <motion.h2 
            className="text-lg font-semibold text-gray-800"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Quick Actions
          </motion.h2>
          
          <div className="flex flex-row flex-wrap gap-4">
            {/* View Prescription Request */}
            <Link href="/pharmacy-partner/custom-feature/request-prescription">
              <motion.button 
                className="group flex h-28 min-w-[300px] flex-1 items-center gap-4 rounded-xl bg-blue-600 px-6 text-left text-white shadow transition hover:bg-blue-700"
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                variants={buttonHoverVariants}
              >
                <motion.div 
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20"
                  whileHover={{ rotate: 10 }}
                >
                  <Pill className="h-7 w-7" />
                </motion.div>
                <div>
                  <p className="font-medium">View Prescription Request</p>
                  <p className="text-sm opacity-90">Check new requests</p>
                </div>
              </motion.button>
            </Link>

            <Link href="/pharmacy-partner/custom-feature/active-orders">
              <motion.button 
                className="group flex h-28 min-w-[300px] flex-1 items-center gap-4 rounded-xl bg-purple-600 px-6 text-left text-white shadow transition hover:bg-purple-700"
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                variants={buttonHoverVariants}
              >
                <motion.div 
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20"
                  whileHover={{ rotate: -10 }}
                >
                  <PackageCheck className="h-7 w-7" />
                </motion.div>
                <div>
                  <p className="font-medium">Processing Orders</p>
                  <p className="text-sm opacity-90">View active orders</p>
                </div>
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Overview / Order History */}
        <motion.div 
          variants={itemVariants}
          className="space-y-3"
        >
          <motion.h2 
            className="text-lg font-semibold text-gray-800"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            Overview
          </motion.h2>
          
          <motion.div 
            className="rounded-xl border-1 border-orange-200 bg-white"
            whileHover={{ 
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              borderColor: "#fb923c"
            }}
          >
            <Link href="/pharmacy-partner/custom-feature/order-history">
              <motion.button 
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                whileHover={{ backgroundColor: "#fef3c7" }}
                whileTap={{ backgroundColor: "#fde68a" }}
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    className="rounded-full bg-gray-100 p-2"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <History className="h-5 w-5 text-gray-600" />
                  </motion.div>
                  <span className="font-medium text-gray-800">Order History</span>
                </div>
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </motion.div>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

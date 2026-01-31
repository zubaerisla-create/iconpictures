// app/settings/page.tsx
"use client";

import { 
  ChevronRight, 
  User, 
  ShieldCheck,
  FileText,
  Star,
  DollarSign,
  Lock,
  Info,
  HelpCircle,
  LogOut,
  Trash2
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'account' | 'performance' | 'help'>('account');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const tabs = [
    { id: 'account', label: 'Account' },
    { id: 'performance', label: 'Performance' },
    { id: 'help', label: 'Help & Support' }
  ] as const;

  const accountItems = [
    {
      icon: <User size={20} />,
      title: "Edit Profile",
      href: "/doctor/custom-feature/edit-profile",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Security",
      href: "/doctor/custom-feature/security",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      icon: <FileText size={20} />,
      title: "Patient Drafts",
      href: "/doctor/custom-feature/patient-drafts",
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600"
    }
  ];

  const performanceItems = [
    {
      icon: <Star size={20} />,
      title: "Rating",
      href: "/doctor/custom-feature/rating",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600"
    },
    {
      icon: <DollarSign size={20} />,
      title: "Earning",
      href: "/doctor/custom-feature/earning",
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600"
    }
  ];

  const helpItems = [
    {
      icon: <Lock size={20} />,
      title: "Privacy & Policy",
      href: "/doctor/custom-feature/privacy-policy",
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: <Info size={20} />,
      title: "About MedLink",
      href: "/help/about",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600"
    },
    {
      icon: <HelpCircle size={20} />,
      title: "Help centre",
      href: "/help/center",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600"
    }
  ];

  const currentItems = 
    activeTab === 'account' ? accountItems :
    activeTab === 'performance' ? performanceItems :
    helpItems;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-9xl mx-auto">
          <div className="flex items-center gap-3">
            <button className="text-gray-700 hover:text-gray-900 text-xl">←</button>
            <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="bg-white border-b border-gray-200 px-5 py-6">
        <div className="max-w-9xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center overflow-hidden">
                <img 
                  src="/api/placeholder/48/48" 
                  alt="Dr. Mickel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Dr. Mickel</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowLogoutModal(true)}
                className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-all duration-200 active:scale-95 flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
              <button 
                onClick={() => setShowDeleteModal(true)}
                className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-all duration-200 active:scale-95 flex items-center gap-2"
              >
                <Trash2 size={16} />
                Delete account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-5">
        <div className="max-w-9xl mx-auto">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-4 text-sm font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full animate-slideIn" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-6">
        <div className="max-w-9xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-fadeIn">
            <div className="divide-y divide-gray-100">
              {currentItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="group flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-all duration-200"
                  style={{
                    animation: `slideInItem 0.3s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-full ${item.iconBg} ${item.iconColor} flex items-center justify-center transition-transform duration-200 group-hover:scale-110`}>
                      {item.icon}
                    </div>
                    <span className="text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                      {item.title}
                    </span>
                  </div>
                  <ChevronRight 
                    size={20} 
                    className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200" 
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Help Center Icon - only show in Help & Support tab */}
          {activeTab === 'help' && (
            <div className="flex justify-center mt-12 animate-fadeIn">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center">
                  <HelpCircle size={64} className="text-gray-300" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce">
                  <span className="text-2xl">❓</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-scaleIn">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut size={32} className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Logout</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to logout?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-200 active:scale-95"
                >
                  Cancel
                </button>
                <button className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-all duration-200 active:scale-95">
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-scaleIn">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} className="text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Delete Account</h3>
              <p className="text-gray-600 mb-6">This action cannot be undone. Are you sure?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-200 active:scale-95"
                >
                  Cancel
                </button>
                <button className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-all duration-200 active:scale-95">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    
    </div>
  );
}
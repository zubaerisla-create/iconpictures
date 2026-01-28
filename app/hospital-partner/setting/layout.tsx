"use client"
// app/settings/layout.tsx
import { 
  ArrowLeft, 
  LogOut, 
  Trash2, 
  User, 
  Settings
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-9xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold">Settings</h1>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowLogoutModal(true)}
                className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 px-3 py-1.5 rounded-md hover:bg-blue-50 transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
              <button 
                onClick={() => setShowDeleteModal(true)}
                className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-800 px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors"
              >
                <Trash2 size={16} />
                Delete account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Profile header */}
      <div className="bg-white border-b">
        <div className="max-w-9xl mx-auto px-4 py-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl font-bold shadow-sm">
            DM
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Dr. Mickel</h2>
            <p className="text-gray-600 text-sm mt-1">General Practitioner</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-9xl mx-auto px-4">
          <nav className="flex space-x-1">
            <TabLink 
              href="/hospital-partner/setting" 
              icon={<Settings size={18} />}
              isActive={pathname === '/hospital-partner/setting'}
            >
              Account
            </TabLink>
            <TabLink 
              href="/hospital-partner/setting/perfomance" 
              icon={<span className="text-lg">📈</span>}
              isActive={pathname === '/hospital-partner/setting/perfomance'}
            >
              Performance
            </TabLink>
            <TabLink 
              href="/hospital-partner/setting/help-support" 
              icon={<span className="text-lg">🛟</span>}
              isActive={pathname === '/hospital-partner/setting/help-support'}
            >
              Help & Support
            </TabLink>
          </nav>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-9xl mx-auto">
        {children}
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 pb-4">
              <h2 className="text-xl font-bold text-gray-900">Log Out</h2>
              <p className="mt-3 text-gray-600">
                Are you sure you want to Log out this Account
              </p>
            </div>
            <div className="flex border-t divide-x">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-4 text-center text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // TODO: Add your actual logout logic here (signOut, redirect, etc.)
                  console.log("User logged out");
                  setShowLogoutModal(false);
                }}
                className="flex-1 py-4 text-center font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 pb-2">
              <h2 className="text-xl font-bold text-gray-900">Delete Account</h2>
              <p className="mt-3 text-gray-600">
                Are you sure you want to delete this Account
              </p>
              <div className="mt-5">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Why do you want to delete your account?
                </label>
                <textarea
                  className="w-full h-28 rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 resize-none"
                  placeholder="Your feedback is optional..."
                />
              </div>
            </div>
            <div className="flex border-t divide-x">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-4 text-center text-gray-700 font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // TODO: Add your actual account deletion logic here (API call, etc.)
                  console.log("Account deletion requested");
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-4 text-center font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// TabLink Component remains unchanged
function TabLink({ 
  href, 
  children, 
  icon,
  isActive = false
}: { 
  href: string; 
  children: React.ReactNode;
  icon?: React.ReactNode;
  isActive?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        flex items-center gap-2 px-4 py-3 font-medium transition-colors relative
        ${isActive 
          ? 'text-blue-600 bg-blue-50' 
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
        }
      `}
    >
      {icon}
      <span>{children}</span>
      <span className={`
        absolute bottom-0 left-0 right-0 h-0.5 
        ${isActive 
          ? 'bg-blue-600 scale-x-100' 
          : 'bg-blue-600 scale-x-0 hover:scale-x-100'
        } 
        transition-transform duration-200
      `}></span>
    </Link>
  );
}
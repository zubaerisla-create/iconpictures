"use client"
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ManagementLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Check which tab is active - FIXED VERSION
  const isActive = (path: string) => {
    // Exact match for root management page
    if (path === '/hospital-partner/management' && pathname === '/hospital-partner/management') {
      return true;
    }
    
    // For other tabs, check exact match or starts with the exact path + '/' 
    // to avoid partial matches
    if (path !== '/hospital-partner/management') {
      return pathname === path || pathname?.startsWith(path + '/');
    }
    
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      {/* Header Banner */}
      <div className="relative mb-10 rounded-2xl overflow-hidden bg-gradient-to-r from-teal-500 to-teal-600 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative px-8 py-10 md:py-14 md:px-12 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Complete Digital Healthcare Platform
            </h1>
            <p className="text-teal-50 text-lg md:text-xl opacity-95 max-w-2xl">
              Book consultations, manage care, and make secure payments — all in one place.
            </p>
          </div>

          {/* Mock hospital image */}
          <div className="w-64 md:w-80 flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop"
              alt="Doctor with patient"
              className="rounded-xl shadow-2xl object-cover aspect-[4/3]"
            />
          </div>
        </div>

        {/* Verification badge */}
        <div className="absolute top-6 right-6 md:top-10 md:right-12 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg border border-white/30">
          <div className="flex items-center gap-3 text-gray-800">
            <div className="bg-green-100 text-green-600 p-1.5 rounded-full">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Verification Completed</div>
              <div className="text-sm text-gray-600 mt-0.5">
                Your account is currently under verification. Once complete, you will be able to start work.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex gap-3">
          <Link
            href="/hospital-partner/management"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/management')
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Doctor
          </Link>
          <Link
            href="/hospital-partner/management/patient"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/management/patient')
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Patient
          </Link>
          <Link
            href="/hospital-partner/management/department"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/management/department')
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Department
          </Link>
        </div>
      </div>

      {/* Page Content */}
      {children}
    </div>
  );
}
"use client"
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BookingLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Fixed isActive function
  const isActive = (path: string) => {
    // For root booking page
    if (path === '/hospital-partner/booking') {
      return pathname === '/hospital-partner/booking';
    }
    
    // For other tabs, check if current path starts with the tab path
    return pathname?.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      {/* Header Banner */}
      
      <div className='text-black text-2xl font-bold pb-4' >
        <h1>Bookings</h1>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex gap-3">
          <Link
            href="/hospital-partner/booking"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/booking') && pathname === '/hospital-partner/booking'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Pending
          </Link>
          <Link
            href="/hospital-partner/booking/confirm"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/booking/confirm')
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Confirm
          </Link>
          <Link
            href="/hospital-partner/booking/reshedule"
            className={`px-6 py-2.5 font-medium rounded-lg shadow-sm transition-colors ${
              isActive('/hospital-partner/booking/reshedule')
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Reschedule
          </Link>
        </div>
      </div>

      {/* Page Content */}
      {children}
    </div>
  );
}

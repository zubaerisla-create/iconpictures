"use client"
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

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
         {/* Hero Section */}
          <Image
            src="/hospital.png"
            alt="hospitalHero"
            width={1200}
            height={400}
            className="w-full h-auto rounded-xl mb-8"
          />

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

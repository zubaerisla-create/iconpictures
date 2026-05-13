'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Home, Calendar, Users, FileText, CalendarCheck, Pill, Settings, LogOut } from 'lucide-react';
import Image from 'next/image';
import ProtectedRoute from '@/lib/interface/auth/ProtectedRoute';
import { useAppDispatch } from '@/lib/store/hooks';
import { logout } from '@/lib/store/slices/authSlice';

const sidebarItems = [
  { name: 'Home', href: '/doctor', icon: Home },
  { name: 'Appointment', href: '/doctor/appointment', icon: Calendar },
  { name: 'Patient', href: '/doctor/patient', icon: Users },
  { name: 'Book Availability', href: '/doctor/book-availability', icon: CalendarCheck },
  { name: 'Prescription', href: '/doctor/prescription', icon: Pill },
  { name: 'Settings', href: '/doctor/setting', icon: Settings },
];

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/auth');
  };

  return (
    <div className="flex h-screen bg-white text-black">
      {/* Sidebar - Desktop fixed, Mobile overlay */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          {/* Replace with your actual logo path */}
          <div className="flex items-center">
               {/* Logo */}
       <Link href="/doctor">
          <Image
            src="/logo.png"   // public/logo.png e thakte hobe
            alt="Logo"
            width={120}
            height={40}
            priority
          />
       </Link>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-700 hover:text-black"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="mt-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-colors ${
                  isActive ? 'bg-[#E9FFFD] text-[#37B7AC] border-l-4 border-[#37B7AC]' : ''
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon 
                  size={20} 
                  className="mr-4" 
                  color={isActive ? "#37B7AC" : "currentColor"}
                />
                <span className={isActive ? "text-[#37B7AC]" : ""}>{item.name}</span>
              </Link>
            );
          })}
          <div className="absolute bottom-0 w-full border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-colors"
            >
              <LogOut size={20} className="mr-4" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with menu button for mobile */}
        <header className="sticky top-0 z-40 flex items-center h-16 px-4 bg-white border-b border-gray-200 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-700 hover:text-black"
          >
            <Menu size={24} />
          </button>
          <div className="ml-4">
            <Link href="/doctor">
              <Image
                src="/logo.png"
                alt="Logo"
                width={100}
                height={35}
                priority
              />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-white text-black">
         <ProtectedRoute>
           {children}
         </ProtectedRoute>
        </main>
      </div>
    </div>
  );
}


'use client';
import React from 'react'
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Calendar, Users, FileText, CalendarCheck, Pill, Settings, LogOut } from 'lucide-react';
import Image from 'next/image';



export default function DoctorLayout({ children }: { children: React.ReactNode }) {
    const sidebarItems = [
        { name: 'Home', href: '/doctor', icon: Home },
        { name: 'Appointment', href: '/doctor/appointment', icon: Calendar },
        { name: 'Patient', href: '/doctor/patient', icon: Users },
        { name: 'Book Availability', href: '/doctor/book-availability', icon: CalendarCheck },
        { name: 'Prescription', href: '/doctor/prescription', icon: Pill },
        { name: 'Settings', href: '/doctor/setting', icon: Settings },
    ];
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();
    return (
        <div className="flex h-screen bg-white text-black">
            
            <div
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
                   
                    <div className="flex items-center">
                      
                        <Image
                            src="/logo.png"   
                            alt="Logo"
                            width={120}
                            height={40}
                            priority
                        />
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-gray-700 hover:text-black"
                    >
                        <X size={24} />
                    </button>
                </div>
                <nav className="mt-8">
                    {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-colors ${isActive ? 'bg-gray-100 text-[#37B7AC] border-l-4 border-[#37B7AC]' : ''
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
                        <Link
                            href="/logout"
                            className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-colors"
                        >
                            <LogOut size={20} className="mr-4" />
                            <span>Logout</span>
                        </Link>
                    </div>
                </nav>
            </div>

            
            <div className="flex-1 flex flex-col overflow-hidden">
                
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 border-b border-gray-200">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden text-gray-700 hover:text-black"
                    >
                        <Menu size={28} />
                    </button>
                    <h1 className="text-2xl font-semibold text-black"> Doctor </h1>
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-black font-bold">
                            U
                        </div>
                    </div>
                </header>

                
                <main className="flex-1 overflow-y-auto p-6 bg-white text-black">
                    {children}
                </main>
            </div>
        </div>
    )
}

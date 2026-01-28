"use client"
// app/doctor/appointments/layout.tsx
import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AppointmentsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const tabs = [
    { label: "Requested", href: "/doctor/appointment" },
    { label: "Upcoming", href: "/doctor/appointment/upcoming" },
    { label: "Ongoing", href: "/doctor/appointment/ongoing" },
    { label: "Completed", href: "/doctor/appointment/completed" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-12 relative">
      {/* Hero / Banner Section — same for all tabs */}
      <div className="relative h-64 md:h-72 bg-gradient-to-r from-cyan-400 to-teal-500 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 lg:px-20">
          {/* Left - Images group */}
          <div className="relative w-3/5 md:w-1/2 h-full flex items-center">
            <div className="relative z-20 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/40 shadow-2xl transform -rotate-6">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&auto=format&fit=crop&q=80"
                alt="Doctor female"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="relative z-10 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/40 shadow-2xl -ml-10 transform rotate-6">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=80"
                alt="Doctor male"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="hidden md:block relative z-0 w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl -ml-10">
              <img
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&auto=format&fit=crop&q=80"
                alt="Doctor"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Right - Text */}
          <div className="text-white z-30 max-w-md">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              Patient Care, In Your Control
            </h1>
            <p className="mt-3 text-white/90 text-base md:text-lg">
              Appointments, consultations, and reports — all in one place
            </p>
          </div>
        </div>

        {/* Logo */}
        <div className="absolute top-5 left-6 md:left-12 flex items-center gap-2 text-white">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 font-bold text-xl shadow-md">
            +
          </div>
          <span className="font-bold text-xl tracking-tight">Medikal</span>
        </div>

        {/* Wavy bottom */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-20 text-teal-50/30"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
          fill="currentColor"
        >
          <path d="M0,96L80,112C160,128,320,160,480,160C640,160,800,128,960,112C1120,96,1280,96,1360,96L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" />
        </svg>
      </div>

      {/* Tabs — shared across all sub-pages */}
      <div className="px-5 md:px-12 lg:px-20 -mt-10 relative z-30">
        <div className="inline-flex bg-white rounded-full shadow-md p-1.5">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all ${
                pathname === tab.href
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Page content changes here (Requested / Upcoming / Ongoing / Completed) */}
      <main className="px-5 md:px-12 lg:px-20 mt-10">{children}</main>
    </div>
  );
}
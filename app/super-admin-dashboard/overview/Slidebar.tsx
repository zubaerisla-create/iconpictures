"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Eye,
  PieChart,
  CreditCard,
  Shield,
  Store,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/super-admin-dashboard" },
  { icon: Users, label: "User Management", href: "/super-admin-dashboard/user-management" },
  { icon: Eye, label: "Monitoring", href: "/super-admin-dashboard/monitoring" },
  { icon: PieChart, label: "Analytics", href: "/super-admin-dashboard/analytics" },
  { icon: CreditCard, label: "Subscription", href: "/super-admin-dashboard/subscription" },
  { icon: Shield, label: "Role", href: "/super-admin-dashboard/role" },
  { icon: Store, label: "Store", href: "/super-admin-dashboard/store" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Determine if current route is active
  const isActive = (href: string) => {
    if (href === "/super-admin-dashboard") {
      return pathname === "/super-admin-dashboard";
    }
    return pathname.startsWith(href);
  };

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close sidebar on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Header - Visible only on small screens */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-6 w-6 text-gray-700" />
          ) : (
            <Menu className="h-6 w-6 text-gray-700" />
          )}
        </button>

        <Image
          src="/mymedpal-4.png"
          alt="MyMedPal Logo"
          width={140}
          height={42}
          className="h-10 w-auto"
          priority
        />
      </header>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0
        z-40
        w-72 bg-white border-r border-gray-200 h-screen
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full overflow-y-auto flex flex-col">
          {/* Logo */}
          <div className="flex items-center justify-center py-6 border-b border-gray-200">
            <Image
              src="/image.png"
              alt="Logo"
              width={150}
              height={50}
              className="w-auto h-auto max-w-[150px]"
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-5 px-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}  
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1.5
                    ${active
                      ? "bg-[#37B7AC] text-white shadow-sm"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    }
                  `}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className={`h-5 w-5 flex-shrink-0 ${active ? "text-white" : "text-gray-500"}`} />
                  <span className="font-medium text-base truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200">
            <Button
              variant="outline"
              className="w-full justify-start py-3 px-4 text-left font-medium hover:bg-gray-100 text-base"
              onClick={() => {
                // Add logout logic here
                setIsOpen(false);
              }}
            >
              <LogOut className="mr-2 h-5 w-5" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile spacer - only visible on mobile */}
      <div className="lg:hidden h-16" />
    </>
  );
}

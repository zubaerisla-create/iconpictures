// app/security/page.tsx   or   components/ChangePasswordForm.tsx

"use client";

import { useState } from "react";
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react"; // ← install: npm install lucide-react
import Link from "next/link";

export default function page() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  return (
    <div className="min-h-screen bg-white px-5 pt-6 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
       <Link href="/pharmacy-partner/setting" >
       
          <button className="text-gray-700 text-2xl hover:text-gray-900">
            <ArrowLeft size={28} />
          </button>
       </Link>
          <h1 className="text-2xl font-semibold text-gray-900">Security</h1>
        </div>

        {/* Optional user avatar / menu icon in top right */}
        <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-600 font-medium">ZM</span>
        </button>
      </div>

      {/* Main content - centered */}
      <div className="max-w-9xl mx-auto flex flex-col items-center">
        {/* Security Icon */}
        <div className="relative w-40 h-40 mb-10">
          <div className="absolute inset-0 flex items-center justify-center">
            <ShieldCheck className="w-28 h-28 text-blue-500 opacity-20" strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Main shield + lock */}
            <div className="relative">
              <svg
                width="120"
                height="120"
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-lg"
              >
                <circle cx="60" cy="60" r="58" stroke="#3B82F6" strokeWidth="4" />
                <path
                  d="M60 30 C45 30 33 42 33 57 V75 C33 90 45 102 60 102 C75 102 87 90 87 75 V57 C87 42 75 30 60 30 Z"
                  fill="#EFF6FF"
                  stroke="#3B82F6"
                  strokeWidth="6"
                />
                <rect x="52" y="65" width="16" height="24" rx="2" fill="#3B82F6" />
                <circle cx="60" cy="60" r="6" fill="#3B82F6" />
              </svg>

              {/* Small orbiting dots (optional enhancement) */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
              <div className="absolute top-1/2 -right-4 w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-150" />
              <div className="absolute bottom-4 right-1/2 translate-x-1/2 w-3 h-3 bg-blue-600 rounded-full animate-pulse delay-300" />
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mb-8">Change Password?</h2>

        {/* Form */}
        <div className="w-full space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••••"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••••"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Save Button */}
          <button className="w-full mt-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-medium text-lg rounded-xl shadow-md transition-all active:scale-[0.98]">
            save
          </button>
        </div>
      </div>
    </div>
  );
}

"use client"

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PrivacyPolicyPage() {
  const router = useRouter();
  
  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
           onClick={handleBack}
            className="text-gray-700 hover:text-gray-900 p-1 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={26} strokeWidth={2.5} />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Privacy and Policy</h1>
        </div>

        {/* Avatar / menu icon */}
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-medium">
          ZM
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-9xl mx-auto px-5 pt-8 pb-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-8 space-y-6 text-gray-800 leading-relaxed">
            <ol className="space-y-6 list-decimal list-inside marker:font-semibold marker:text-gray-900">
              <li>
                <span className="font-medium text-gray-900">
                  Welcome to MedLink AI.
                </span>{" "}
                By using our services, you agree to abide by the terms and conditions outlined below. These terms govern your access to and use of MedLink AI tools and services, so please review them carefully before proceeding.
              </li>

              <li>
                MedLink AI provides innovative tools designed to enhance how you capture and manage voice recordings.
              </li>

              <li>
                Our services include voice-to-text transcription and AI-driven summarization, which are intended for lawful, ethical purposes only.
              </li>

              <li>
                You must ensure compliance with applicable laws, including obtaining consent from all participants when recording conversations. MedLink AI disclaims liability for any misuse of its tools.
              </li>
            </ol>

            {/* Optional extra spacing / footer note */}
            <div className="pt-4 border-t border-gray-100 mt-6">
              <p className="text-sm text-gray-600 text-center">
                Last updated: January 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

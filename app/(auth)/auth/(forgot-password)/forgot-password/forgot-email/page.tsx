// app/forgot-password/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useResendOTPMutation } from "@/lib/store/slices/authApiSlice";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [canResend, setCanResend] = useState(true);
  const [countdown, setCountdown] = useState(0);
  
 // RTK Query mutation for resending OTP
  const [resendOTP, { isLoading: isResending }] = useResendOTPMutation();

  // Countdown logic
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError("Please enter your email");
      setMessage("");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setMessage("");
      return;
    }

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      console.log("Requesting password reset OTP for:", email);
      
      // Call resend OTP API for password reset
      const response = await resendOTP({
        email: email,
      }).unwrap();

      console.log("OTP sent successfully:", response);
      
      // Store email in localStorage for the verification page
      localStorage.setItem('resetPasswordEmail', email);
      
      setMessage("OTP sent to your email ✓");
      startResendTimer();
      
      // Redirect to OTP verification page after short delay
      setTimeout(() => {
        router.push(`/auth/forgot-password/reset-password-otp?email=${encodeURIComponent(email)}`);
      }, 1500);
      
    } catch (err: any) {
      console.error("Failed to send OTP:", err);
      
      // Handle API error responses
      if (err.data) {
        if (err.data.email) {
          setError(err.data.email[0] || "Invalid email");
        } else if (err.data.detail) {
          setError(err.data.detail);
        } else if (err.data.message) {
          setError(err.data.message);
        } else if (err.data.error) {
          setError(err.data.error);
        } else {
          setError("Failed to send OTP. Please try again.");
        }
      } else if (err.message) {
        setError(err.message);
      } else if (err.status === 'FETCH_ERROR') {
        setError("Network error. Please check your connection.");
      } else {
        setError("Failed to send OTP. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend || !email.trim()) return;

    // Validate email again
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      console.log("Resending password reset OTP for:", email);
      
      const response = await resendOTP({
        email: email,
      }).unwrap();

      console.log("OTP resent successfully:", response);
      
      setMessage("New OTP sent ✓");
      startResendTimer();
      
    } catch (err: any) {
      console.error("Failed to resend OTP:", err);
      
      if (err.data) {
        if (err.data.email) {
          setError(err.data.email[0] || "Invalid email");
        } else if (err.data.detail) {
          setError(err.data.detail);
        } else if (err.data.message) {
          setError(err.data.message);
        } else {
          setError("Failed to resend OTP. Please try again.");
        }
      } else {
        setError("Failed to resend OTP. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const startResendTimer = () => {
    setCanResend(false);
    setCountdown(60);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700">Forgot Password</h1>
          <p className="text-gray-600 mt-2">
            Enter your email to receive OTP
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">✉️</span>
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                  setMessage("");
                }}
                className={`block w-full pl-10 pr-4 py-3 border ${
                  error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                } rounded-lg focus:ring-2 outline-none transition`}
                placeholder="doctor@example.com"
                required
                autoFocus
                disabled={isLoading || isResending}
              />
            </div>
            {error && (
              <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || isResending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending..." : "Send OTP"}
          </button>

        

          {/* Status Message */}
          {message && (
            <div className="text-center text-sm mt-4 text-green-600">
              {message}
            </div>
          )}

          {/* Back to Login */}
          <div className="text-center mt-6">
            <Link
              href="/auth/sign-in"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              ← Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

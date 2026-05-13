// app/auth/reset-password/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail, KeyRound, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { 
  useResetPasswordMutation,
  useResendOTPMutation 
} from '@/lib/store/slices/authApiSlice';

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromUrl = searchParams.get('email');
  const otpFromUrl = searchParams.get('otp');
  
  const [resetPassword, { isLoading: isResetting }] = useResetPasswordMutation();
  const [resendOTP, { isLoading: isResending }] = useResendOTPMutation();
  
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    new_password: '',
    confirm_password: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [resendSuccess, setResendSuccess] = useState('');
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    // Pre-fill email and OTP from URL params
    if (emailFromUrl) {
      setFormData(prev => ({ ...prev, email: decodeURIComponent(emailFromUrl) }));
    }
    if (otpFromUrl) {
      setFormData(prev => ({ ...prev, otp: otpFromUrl }));
    }
  }, [emailFromUrl, otpFromUrl]);

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // For OTP field, only allow digits and max 6 characters
    if (name === 'otp') {
      // Only allow digits
      if (value && !/^\d*$/.test(value)) return;
      // Limit to 6 digits
      if (value.length > 6) return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccessMessage('');
    setResendSuccess('');
  };

  const validateForm = () => {
    if (!formData.email) {
      setError('Email is required');
      return false;
    }
    
    if (!formData.otp || formData.otp.length !== 6) {
      setError('Valid 6-digit OTP is required');
      return false;
    }
    
    if (!formData.new_password) {
      setError('New password is required');
      return false;
    }
    
    if (formData.new_password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    
    if (formData.new_password !== formData.confirm_password) {
      setError('Passwords do not match');
      return false;
    }
    
    return true;
  };

  const handleResendOTP = async () => {
    if (!formData.email) {
      setError('Email is required to resend OTP');
      return;
    }

    setError('');
    setResendSuccess('');
    
    try {
      console.log('Resending OTP to:', formData.email);
      
      const response = await resendOTP({
        email: formData.email
      }).unwrap();

      console.log('Resend OTP response:', response);
      
      setResendSuccess('OTP resent successfully! Please check your email.');
      setCountdown(60); // Start 60 second countdown
      
      // Clear any previous success message
      setSuccessMessage('');
      
    } catch (err: any) {
      console.error('Resend OTP error:', err);
      
      if (err.data) {
        if (err.data.email) {
          setError(err.data.email[0] || 'Invalid email');
        } else if (err.data.detail) {
          setError(err.data.detail);
        } else if (err.data.message) {
          setError(err.data.message);
        } else if (err.data.error) {
          setError(err.data.error);
        } else {
          setError('Failed to resend OTP. Please try again.');
        }
      } else if (err.status === 'FETCH_ERROR') {
        setError('Network error. Please check your connection.');
      } else {
        setError('Failed to resend OTP. Please try again.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setResendSuccess('');

    if (!validateForm()) {
      return;
    }

    try {
      console.log('Resetting password for:', formData.email);
      console.log('With OTP:', formData.otp);
      
      const response = await resetPassword({
        email: formData.email,
        otp: formData.otp,
        new_password: formData.new_password,
      }).unwrap();

      console.log('Password reset successful:', response);
      
      setSuccessMessage('Password reset successfully! Redirecting to login...');
      
      // Clear any stored email
      localStorage.removeItem('resetPasswordEmail');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/auth/sign-in?reset=true');
      }, 2000);
      
    } catch (err: any) {
      console.error('Password reset error:', err);
      
      if (err.data) {
        if (err.data.email) {
          setError(err.data.email[0] || 'Invalid email');
        } else if (err.data.otp) {
          setError(err.data.otp[0] || 'Invalid OTP');
        } else if (err.data.new_password) {
          setError(err.data.new_password[0] || 'Invalid password');
        } else if (err.data.detail) {
          setError(err.data.detail);
        } else if (err.data.message) {
          setError(err.data.message);
        } else if (err.data.error) {
          setError(err.data.error);
        } else {
          setError('Failed to reset password. Please try again.');
        }
      } else if (err.status === 'FETCH_ERROR') {
        setError('Network error. Please check your connection.');
      } else {
        setError('Failed to reset password. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">
            Reset Password
          </h1>
          <p className="text-sm text-gray-600">
            Enter the OTP and your new password
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-600 text-center">{successMessage}</p>
          </div>
        )}

        {/* Resend Success Message */}
        {resendSuccess && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-600 text-center">{resendSuccess}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600 text-center">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="pl-11 bg-gray-50"
                readOnly
                disabled
              />
            </div>
          </div>

          {/* OTP Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              6-Digit OTP
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter 6-digit OTP"
                className="pl-11"
                maxLength={6}
                inputMode="numeric"
                autoFocus
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Enter the 6-digit code sent to your email
            </p>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <Input
                type={showPassword ? 'text' : 'password'}
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                placeholder="Enter new password"
                className="pl-11 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Password must be at least 8 characters long
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                placeholder="Confirm new password"
                className="pl-11 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isResetting}
          >
            {isResetting ? 'Resetting...' : 'Reset Password'}
          </Button>

          {/* Resend OTP Button - Below Reset Password */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={isResending || countdown > 0}
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center gap-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <RefreshCw size={16} className={isResending ? 'animate-spin' : ''} />
              {isResending ? 'Sending...' : countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center gap-2 mt-4">
            <Link
              href="/auth/forgot-password/forgot-email"
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              ← Back to Forgot Password
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

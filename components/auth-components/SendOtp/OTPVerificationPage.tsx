// app/auth/verification/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { otpVerificationSchema } from '@/lib/interface/auth/verify.interface';
import { Button } from '@/components/ui/Button';
import VerificationImage from '@/public/images/verify-icon.png';
import { useVerifyOTPMutation } from '@/lib/store/slices/authApiSlice';
import { useLoginMutation } from '@/lib/store/slices/authApiSlice';
import { useAppDispatch } from '@/lib/store/hooks';
import { setCredentials } from '@/lib/store/slices/authSlice';

export default function OTPVerificationPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [verifyOTP, { isLoading: isVerifying }] = useVerifyOTPMutation();
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']); // Changed to 6 fields
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Get email from localStorage
    const storedEmail = localStorage.getItem('verificationEmail');
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      // If no email, redirect to signup
      router.push('/auth/sign-up/doctor');
    }

    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, [router]);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) { // Changed to 5 (since indices 0-5)
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6); // Changed to 6
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split('');
    setOtp([...newOtp, ...Array(6 - newOtp.length).fill('')]); // Changed to 6

    const lastIndex = Math.min(newOtp.length, 5); // Changed to 5
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const otpString = otp.join('');
      const validatedData = otpVerificationSchema.parse({ otp: otpString });

      // Verify OTP
      console.log('Verifying OTP for:', email);
      const verifyResponse = await verifyOTP({
        email,
        otp: otpString,
      }).unwrap();

      console.log('OTP verified successfully:', verifyResponse);

      // After OTP verification, automatically login
      // Get password from somewhere? For now, we'll redirect to login
      // In a real app, you might have the password stored temporarily
      
      // Clear verification email from storage
      localStorage.removeItem('verificationEmail');
      
      // Redirect to login with success message
      router.push('/auth/sign-in?verified=true');
      
    } catch (error: any) {
      console.error('OTP verification error:', error);
      
      if (error.data) {
        // Handle API error response
        if (error.data.otp) {
          setError(error.data.otp[0] || 'Invalid OTP');
        } else if (error.data.detail) {
          setError(error.data.detail);
        } else if (error.data.message) {
          setError(error.data.message);
        } else {
          setError('Invalid OTP. Please try again.');
        }
      } else if (error.message) {
        setError(error.message);
      } else {
        setError('Verification failed. Please try again.');
      }
    }
  };

  const handleResendOTP = async () => {
    setOtp(['', '', '', '', '', '']); // Changed to 6 fields
    setError('');
    inputRefs.current[0]?.focus();
    
    try {
      // You'll need to add a resend OTP endpoint
      // For now, just show a message
      console.log('Resend OTP for:', email);
      // await resendOTP({ email }).unwrap();
      setError('OTP resent successfully!');
    } catch (error) {
      setError('Failed to resend OTP. Please try again.');
    }
  };

  // Mask email for display
  const maskEmail = (email: string) => {
    const [localPart, domain] = email.split('@');
    if (localPart.length <= 2) return email;
    const maskedLocal = localPart[0] + '***' + localPart[localPart.length - 1];
    return `${maskedLocal}@${domain}`;
  };

  return (
    <div className="max-w-xl mx-auto px-4 flex items-center justify-center md:px-4 py-8">
      <div className="w-full p-8 shadow border-2 rounded-2xl bg-white">
        <div className="w-full">
          {/* Illustration */}
          <div className="flex w-full justify-center mb-6">
            <div className="relative h-48">
              <Image src={VerificationImage} alt="verification illustration" />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              OTP Verification
            </h1>
            <p className="text-sm text-gray-600 mb-1">
              Enter the 6-digit OTP sent to your Email
            </p>
            <p className="text-sm font-medium text-gray-800">
              {email ? maskEmail(email) : 'Loading...'}
            </p>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit}>
            {/* OTP Inputs */}
            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={index === 0 ? handlePaste : undefined}
                  className="w-14 h-14 text-center text-2xl font-semibold border-2 border-gray-300 rounded-lg focus:border-[#0078D4] focus:outline-none focus:ring-2 focus:ring-[#0078D4] transition-all"
                  disabled={isVerifying || isLoggingIn}
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-center text-sm text-red-500 mb-4">{error}</p>
            )}

            {/* Resend OTP */}
            <p className="text-center text-sm text-gray-600 mb-6">
              OTP not Received?{' '}
              <button
                type="button"
                onClick={handleResendOTP}
                className="text-[#0078D4] font-medium hover:underline"
                disabled={isVerifying || isLoggingIn}
              >
                Resend OTP
              </button>
            </p>

            {/* Verify Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isVerifying || isLoggingIn || otp.some((digit) => !digit)}
            >
              {isVerifying ? 'Verifying...' : isLoggingIn ? 'Logging in...' : 'Verify'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
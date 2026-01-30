'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { otpVerificationSchema } from '@/lib/interface/auth/verify.interface';
import { Button } from '@/components/ui/Button';
import VerificationImage from '@/public/images/verify-icon.png';
export default function OTPVerificationPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only take last character
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 4) {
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
    const pastedData = e.clipboardData.getData('text').slice(0, 5);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split('');
    setOtp([...newOtp, ...Array(5 - newOtp.length).fill('')]);

    // Focus last filled input
    const lastIndex = Math.min(newOtp.length, 4);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const otpString = otp.join('');
      const validatedData = otpVerificationSchema.parse({ otp: otpString });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      router.push('/auth/success');
    } catch (error: any) {
      if (error.errors) {
        setError(error.errors[0].message);
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    // Simulate resend OTP
    setOtp(['', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
    console.log('OTP Resent');
  };

  return (
    <div className=" max-w-xl mx-auto px-4  flex items-center justify-center  md:px-4  py-8">
      <div className="w-full p-8 shadow border-2 rounded-2xl bg-white  ">
        <div className=" w-full   ">
          {/* Illustration */}
          <div className="flex w-full justify-center mb-6">
            <div className="relative  h-48">
              {/* Simple SVG illustration placeholder */}
            <Image src={VerificationImage} alt='verification illustration' />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              OTP Verification
            </h1>
            <p className="text-sm text-gray-600 mb-1">
              Enter the OTP sent to your Email
            </p>
            <p className="text-sm font-medium text-gray-800">
              j***e.smith@gmail.com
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
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-center text-sm text-red-500 mb-4">{error}</p>
            )}

            {/* Resend OTP */}
            <p className="text-center text-sm text-gray-600 mb-6">
              OTP not Received ?{' '}
              <button
                type="button"
                onClick={handleResendOTP}
                className="text-[#0078D4] font-medium hover:underline"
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
              disabled={isLoading || otp.some((digit) => !digit)}
            >
              {isLoading ? 'Verifying...' : 'Verify'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useEffect } from 'react';

export default function SignupSuccessPage() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/auth/sign-in');
        }, 5000);

        return () => clearTimeout(timer);
    }, [router]);

    const handleBackToLogin = () => {
        router.push('/auth/sign-in');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    {/* Animated Success Badge */}
                    <div className="flex justify-center mb-6">
                        <div className="relative w-32 h-32">
                            {/* Rotating Badge Container */}
                            <div className="absolute inset-0 animate-spin-slow">
                                <svg className="w-full h-full" viewBox="0 0 128 128">
                                    {/* Badge notches that rotate */}
                                    {[...Array(12)].map((_, i) => {
                                        const angle = (i * 360) / 12;
                                        const x = 64 + 60 * Math.cos((angle * Math.PI) / 180);
                                        const y = 64 + 60 * Math.sin((angle * Math.PI) / 180);
                                        return (
                                            <circle
                                                key={i}
                                                cx={x}
                                                cy={y}
                                                r="6"
                                                fill="#0078D4"
                                                className="animate-pulse"
                                                style={{
                                                    animationDelay: `${i * 0.1}s`,
                                                }}
                                            />
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* Center Circle (doesn't rotate) */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-28 h-28 rounded-full bg-[#0078D4] flex items-center justify-center animate-scaleIn shadow-lg">
                                    {/* White border ring */}
                                    <div className="absolute inset-0 rounded-full border-8 border-white"></div>

                                    {/* Checkmark */}
                                    <CheckCircle2 
                                        className="w-16 h-16 text-white animate-checkmark z-10" 
                                        strokeWidth={3} 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Success Message */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-[#00B894] mb-3 animate-fadeInUp">
                            Congratulations!
                        </h1>
                        <p className="text-gray-600 text-sm animate-fadeInUp animation-delay-200">
                            Your account has been created successfully
                        </p>
                    </div>

                    {/* Back to Login Button */}
                    <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        className="w-full animate-fadeInUp animation-delay-400"
                        onClick={handleBackToLogin}
                    >
                        Back to Login
                    </Button>

                    {/* Auto-redirect message */}
                    <p className="text-center text-xs text-gray-500 mt-4 animate-fadeInUp animation-delay-600">
                        Redirecting to login in 5 seconds...
                    </p>
                </div>
            </div>
        </div>
    );
}

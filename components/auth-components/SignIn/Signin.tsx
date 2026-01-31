'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, Stethoscope, Pill, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { LoginFormData, loginSchema } from '@/lib/interface/sign-in/sign-in';
import { ZodError } from 'zod';

type UserRole = 'doctor' | 'pharmacy-partner' | 'hospital-partner';

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    // Get role from URL query parameter, default to 'doctor'
    const roleFromUrl = searchParams.get('role') as UserRole;
    const validRoles: UserRole[] = ['doctor', 'pharmacy-partner', 'hospital-partner'];
    const defaultRole = validRoles.includes(roleFromUrl) ? roleFromUrl : 'doctor';
    
    const [selectedRole, setSelectedRole] = useState<UserRole>(defaultRole);
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: '',
        rememberMe: false,
    });
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Update selectedRole when URL changes
    useEffect(() => {
        if (roleFromUrl && validRoles.includes(roleFromUrl)) {
            setSelectedRole(roleFromUrl);
        }
    }, [roleFromUrl]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        // Clear error when user starts typing
        if (errors[name as keyof LoginFormData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Validate with Zod
            const validatedData = loginSchema.parse(formData);

            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            console.log('Login successful:', validatedData);
            console.log('Selected Role:', selectedRole);

            // Navigate to role-specific dashboard based on selected role
            router.push(`/${selectedRole}`);
        } catch (error: unknown) {
            if (error instanceof ZodError) {
                const formattedErrors: Partial<Record<keyof LoginFormData, string>> = {};
                error.errors.forEach((err) => {
                    if (err.path[0]) {
                        formattedErrors[err.path[0] as keyof LoginFormData] = err.message;
                    }
                });
                setErrors(formattedErrors);
            } else {
                console.error('Login error:', error);
                // Handle other types of errors if needed
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotPassword = () => {
        router.push('/auth/forgot-password');
    };

    const handleRoleChange = (role: UserRole) => {
        setSelectedRole(role);
        // Update URL with selected role without navigating
        const params = new URLSearchParams(searchParams.toString());
        params.set('role', role);
        router.push(`?${params.toString()}`, { scroll: false });
    };

    const roleButtons = [
        { value: 'doctor' as UserRole, label: 'Doctor', icon: Stethoscope },
        { value: 'pharmacy-partner' as UserRole, label: 'Pharmacy', icon: Pill },
        { value: 'hospital-partner' as UserRole, label: 'Hospital', icon: Building2 },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Login</h1>
                    </div>

                    {/* Role Selection Buttons */}
                    <div className="flex gap-2 mb-6">
                        {roleButtons.map((role) => {
                            const Icon = role.icon;
                            const isSelected = selectedRole === role.value;
                            return (
                                <div
                                    key={role.value}
                                    onClick={() => handleRoleChange(role.value)}
                                    className={`
                                        flex-1 flex flex-row w-fit items-center py-0 px-2 rounded-full cursor-pointer transition-all duration-200
                                        ${isSelected
                                            ? 'border-[#0078D4] bg-[#0078D4]/10 text-[#0078D4]'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-[#0078D4]/50 hover:bg-[#0078D4]/5'
                                        }
                                    `}
                                >
                                    <span className="text-xs font-medium">{role.label}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email Input */}
                        <div>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    error={errors.email}
                                    className="pl-11"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                <Input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    error={errors.password}
                                    className="pl-11 pr-11"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center cursor-pointer group">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="w-4 h-4 rounded border-gray-300 text-[#0078D4] focus:ring-[#0078D4] focus:ring-offset-0 cursor-pointer"
                                />
                                <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-900">
                                    Remember me
                                </span>
                            </label>

                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="text-sm text-[#0078D4] hover:underline font-medium"
                            >
                                Forget password
                            </button>
                        </div>

                        {/* Login Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Logging in...' : `Login as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1).replace('-partner', '')}`}
                        </Button>
                    </form>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account?{' '}
                        <button
                            onClick={() => router.push('/auth')}
                            className="text-[#0078D4] font-medium hover:underline"
                        >
                            Sign up here
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
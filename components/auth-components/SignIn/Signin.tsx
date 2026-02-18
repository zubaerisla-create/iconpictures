// app/auth/sign-in/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, Stethoscope, Pill, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { LoginFormData, loginSchema } from '@/lib/interface/sign-in/sign-in';
import { ZodError } from 'zod';
import { useAppDispatch } from '@/lib/store/hooks';
import { useLoginMutation } from '@/lib/store/slices/authApiSlice';
import { setCredentials } from '@/lib/store/slices/authSlice';

type UserRole = 'doctor' | 'pharmacy-partner' | 'hospital-partner';

export default function LoginPage() {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const searchParams = useSearchParams();
    
    // RTK Query mutation
    const [login, { isLoading: isLoginLoading, error: loginError }] = useLoginMutation();
    
    // Check if user just verified OTP
    const verified = searchParams.get('verified');
    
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
    const [apiError, setApiError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // Show success message if user just verified
    useEffect(() => {
        if (verified === 'true') {
            setSuccessMessage('Email verified successfully! Please login.');
        }
    }, [verified]);

    // Update selectedRole when URL changes
    useEffect(() => {
        if (roleFromUrl && validRoles.includes(roleFromUrl)) {
            setSelectedRole(roleFromUrl);
        }
    }, [roleFromUrl]);

    // Handle API errors
    useEffect(() => {
        if (loginError) {
            console.error('Login error details:', loginError);
            
            if ('status' in loginError) {
                if (loginError.status === 'FETCH_ERROR') {
                    setApiError('Cannot connect to server. Please check your internet connection or try again later.');
                } else if (loginError.status === 401) {
                    setApiError('Invalid email or password. Please try again.');
                } else if (loginError.status === 400) {
                    const errorData = loginError.data as any;
                    setApiError(errorData?.message || errorData?.detail || 'Invalid request. Please check your input.');
                } else if (loginError.status === 403) {
                    setApiError('You do not have permission to access this resource.');
                } else if (loginError.status === 404) {
                    setApiError('Login service not found. Please contact support.');
                } else if (loginError.status === 500) {
                    setApiError('Server error. Please try again later.');
                } else {
                    setApiError('Login failed. Please try again.');
                }
            } else if ('error' in loginError) {
                setApiError(loginError.error || 'An unexpected error occurred.');
            } else {
                setApiError('An unexpected error occurred.');
            }
        }
    }, [loginError]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        if (errors[name as keyof LoginFormData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
        if (apiError) {
            setApiError(null);
        }
        if (successMessage) {
            setSuccessMessage(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const validatedData = loginSchema.parse(formData);

            console.log('Attempting login with:', { email: validatedData.email });

            const response = await login({
                email: validatedData.email,
                password: validatedData.password,
            }).unwrap();

            console.log('Login successful:', response);

            // Store tokens based on remember me preference
            if (validatedData.rememberMe) {
                localStorage.setItem('accessToken', response.access);
                localStorage.setItem('refreshToken', response.refresh);
            } else {
                sessionStorage.setItem('accessToken', response.access);
                sessionStorage.setItem('refreshToken', response.refresh);
            }
            
            // Dispatch setCredentials to update Redux store
            dispatch(setCredentials({
                user: response.user,
                accessToken: response.access,
                refreshToken: response.refresh,
            }));

            // Navigate based on user role from API
            const userRole = response.user.role.toLowerCase();
            
            // Map API role to route
            const roleRoutes: Record<string, string> = {
                'doctor': '/doctor',
                'pharmacy': '/pharmacy-partner',
                'hospital': '/hospital-partner',
                'patient': '/patient',
            };
            
            const route = roleRoutes[userRole] || `/${selectedRole}`;
            router.push(route);
            
        } catch (error: unknown) {
            if (error instanceof ZodError) {
                const formattedErrors: Partial<Record<keyof LoginFormData, string>> = {};
                error.errors.forEach((err) => {
                    if (err.path[0]) {
                        formattedErrors[err.path[0] as keyof LoginFormData] = err.message;
                    }
                });
                setErrors(formattedErrors);
            }
        }
    };

    const handleForgotPassword = () => {
        router.push('/auth/forgot-password');
    };

    const handleRoleChange = (role: UserRole) => {
        setSelectedRole(role);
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

                    {/* Success Message */}
                    {successMessage && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-sm text-green-600">{successMessage}</p>
                        </div>
                    )}

                    {/* API Error Message */}
                    {apiError && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{apiError}</p>
                        </div>
                    )}

                    {/* Role Selection Buttons */}
                    <div className="flex gap-2 mb-6">
                        {roleButtons.map((role) => {
                            const Icon = role.icon;
                            const isSelected = selectedRole === role.value;
                            return (
                                <button
                                    key={role.value}
                                    type="button"
                                    onClick={() => handleRoleChange(role.value)}
                                    className={`
                                        flex-1 flex items-center justify-center gap-1 py-2 px-2 rounded-full cursor-pointer transition-all duration-200 text-xs font-medium
                                        ${isSelected
                                            ? 'bg-[#0078D4] text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }
                                    `}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{role.label}</span>
                                </button>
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
                            disabled={isLoginLoading}
                        >
                            {isLoginLoading ? 'Logging in...' : `Login as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1).replace('-partner', '')}`}
                        </Button>
                    </form>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account?{' '}
                        <button
                            onClick={() => router.push('/auth/sign-up/doctor')}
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
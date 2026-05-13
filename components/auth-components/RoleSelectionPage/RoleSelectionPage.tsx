'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ROLE_OPTIONS, UserRole } from '@/lib/interface/auth/auth.interface';
import { RoleSelectionCard } from '../AuthCard/RoleSelectionCard';

export default function RoleSelectionPage() {
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

    const handleRoleSelection = (role: UserRole) => {
        setSelectedRole(role);
        localStorage.setItem('role', role);
        setTimeout(() => {

            router.push(`/auth/${role}-create`);
        }, 300);
    };

    return (
        <div className=" flex items-center w-full md:w-[600px] mx-auto justify-center px-12 bg-white py-12 shadow-2xs border border-gray-200 rounded-md   ">
            <div className='w-full px-4 h-full border-dashed border-l-2 border-blue-200 rounded-t-[90px]' >
                <div className="w-full  ">
                    {/* Header */}
                    <div className="text-center py-4">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Welcome to my myMedPal
                        </h1>
                        <p className="text-gray-600 text-xl">
                            Choose account type to get started
                        </p>
                    </div>

                    {/* Role Selection Cards */}
                    <div className=" space-y-2   rounded-2xl">
                        {ROLE_OPTIONS.map((option) => (
                            <RoleSelectionCard
                                key={option.id}
                                role={option.id}
                                label={option.label}
                                isSelected={selectedRole === option.id}
                                onClick={handleRoleSelection}
                            />
                        ))}
                    </div>

                    {/* Footer
        <p className="text-center text-xs text-gray-500 mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p> */}
                </div>
            </div>
        </div>
    );
}

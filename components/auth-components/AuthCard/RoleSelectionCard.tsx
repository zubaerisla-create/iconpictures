'use client';

import { UserRole } from '@/lib/interface/auth/auth.interface';
import { cn } from '@/lib/utils';
import { Stethoscope, Pill, Building2 } from 'lucide-react';

interface RoleSelectionCardProps {
  role: UserRole;
  label: string;
  isSelected?: boolean;
  onClick: (role: UserRole) => void;
}

const iconMap = {
  doctor: Stethoscope,
  'pharmacy-partner': Pill,
  'hospital-partner': Building2,
};

export function RoleSelectionCard({
  role,
  label,
  isSelected = false,
  onClick,
}: RoleSelectionCardProps) {
  const Icon = iconMap[role];

  return (
    <button
      type="button"
      onClick={() => onClick(role)}
      className={cn(
        'w-full flex items-center  cursor-pointer py-1 my-4 rounded-lg border-2 transition-all duration-300 ease-in-out transform',
        'hover:border-blue-500 hover:bg-blue-500/5 hover:scale-[1.02] hover:shadow-md',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        'active:scale-[0.98]',
        isSelected
          ? 'border-blue-500 bg-blue-500 shadow-sm'
          : 'border-gray-200 bg-white'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center w-10 h-10 rounded-md transition-all text-blue-400 duration-300 ease-in-out',
         
        )}
      >
        <Icon className={cn(
          "w-5 h-5 transition-transform duration-300",
          isSelected && "animate-pulse"
        )} />
      </div>
      <span
        className={cn(
          'text-base font-medium text-left transition-all duration-300',
          isSelected ? 'text-[#00B8A9] translate-x-1' : 'text-gray-500 translate-x-0'
        )}
      >
        {label}
      </span>
    </button>
  );
}

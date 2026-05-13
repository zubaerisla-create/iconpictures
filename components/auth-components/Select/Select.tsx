'use client';

import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  multiple?: boolean;
  error?: string;
}

export function Select({
  options,
  value = [],
  onChange,
  placeholder = 'Select...',
  multiple = false,
  error,
}: SelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = (optionValue: string) => {
    if (multiple) {
      const newValue = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      onChange(newValue);
    } else {
      onChange([optionValue]);
      setIsOpen(false);
    }
  };

  const selectedLabels = options
    .filter((opt) => value.includes(opt.value))
    .map((opt) => opt.label)
    .join(', ');

  return (
    <div ref={selectRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm transition-colors',
          'hover:border-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent',
          error && 'border-red-500 focus:ring-red-500',
          !selectedLabels && 'text-gray-400'
        )}
      >
        <span className="truncate text-black/40">
          {selectedLabels || placeholder}
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-gray-500 transition-transform',
            isOpen && 'transform rotate-180'
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-white border text-black border-gray-300 rounded-lg shadow-lg top-7 overflow-auto">
          {options.map((option) => {
            const isSelected = value.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleToggle(option.value)}
                className={cn(
                  'w-full flex items-center justify-between px-4 py-3 text-sm text-left transition-colors',
                  'hover:bg-blue-50',
                  isSelected && 'bg-blue-100'
                )}
              >
                <span className={cn(isSelected && 'font-medium text-[#0078D4]')}>
                  {option.label}
                </span>
                {isSelected && (
                  <Check className="w-4 h-4 text-[#0078D4]" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

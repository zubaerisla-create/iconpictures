export type UserRole = 'doctor' | 'pharmacy-partner' | 'hospital-partner';

export interface RoleOption {
  id: UserRole;
  label: string;
  icon: string;
}

export const ROLE_OPTIONS: RoleOption[] = [
  {
    id: 'doctor',
    label: 'Doctor',
    icon: 'stethoscope',
  },
  {
    id: 'pharmacy-partner',
    label: 'Pharmacy Partner',
    icon: 'pill',
  },
  {
    id: 'hospital-partner',
    label: 'Hospital Partner',
    icon: 'building',
  },
];

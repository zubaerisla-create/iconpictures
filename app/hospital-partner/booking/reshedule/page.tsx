// components/AppointmentCards.tsx
import Image from 'next/image';
import { Calendar, Copy } from 'lucide-react';

const appointments = [
  {
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
  {
    name: 'Savannah Nguyen',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
  {
    name: 'Jane Cooper',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
  {
    name: 'Brooklyn Simmons',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
  {
    name: 'Ralph Edwards',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
  {
    name: 'Leslie Alexander',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e0e?w=150&h=150&fit=crop&crop=face',
    date: '24 October, 2025',
  },
];

export default function AppointmentCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 max-w-7xl mx-auto">
      {appointments.map((appt) => (
        <div
          key={appt.name}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden">
                <Image
                  src={appt.avatar}
                  alt={appt.name}
                  width={44}
                  height={44}
                  className="object-cover"
                  priority={false}
                />
              </div>
              <h3 className="font-semibold text-gray-900">{appt.name}</h3>
            </div>

            <button className="text-gray-400 hover:text-gray-600">
              <Copy size={18} />
            </button>
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Calendar size={16} />
            <span>{appt.date}</span>
          </div>

          {/* Doctor */}
          <div className="text-sm text-gray-700 mb-4">
            Dr. Emily Rodríguez
          </div>

          {/* Times */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Previous Time :</span>
              <span className="font-medium">9:30 PM</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-medium">
              <span>Reschedule :</span>
              <span>12:00 PM</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
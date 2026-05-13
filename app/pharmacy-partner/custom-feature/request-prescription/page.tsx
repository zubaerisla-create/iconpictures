// app/prescriptions/page.tsx
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

type Prescription = {
  name: string;
  phone: string;
  address: string;
  avatar: string;
  medicine: string;
  price: string;
};

const mockData: Prescription[] = [
  {
    name: 'Ada Selgiz',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    medicine: 'Paracetamol 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Gima Byte',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    medicine: 'Amoxilin 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Charlie CT',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    medicine: 'Peradox 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Mizo Vao',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    medicine: 'Metronidazol 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Jenny Wilson',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    medicine: 'Paracetamol 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Devon Lane',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    medicine: 'Amoxilin 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Theresa Webb',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150',
    medicine: 'Peradox 500mg (x2)',
    price: '$250',
  },
  {
    name: 'Albert Flores',
    phone: '8256***120',
    address: '1901 Thornhill Cir',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    medicine: 'Metronidazol 500mg (x2)',
    price: '$250',
  },
];

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8 px-3 sm:px-4 lg:px-6">
      <div className="max-w-9xl mx-auto">
        <div className='flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6'>
          <Link href="/pharmacy-partner" className="text-gray-700 hover:text-gray-900">
            <ArrowLeft size={22} className="sm:w-6 sm:h-6" strokeWidth={2.5} />
          </Link>
          
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Request Prescription
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {mockData.map((item, i) => (
            <div
              key={i}
              className="w-full rounded-xl sm:rounded-2xl border border-orange-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              {/* Header */}
              <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-orange-200">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 40px, 48px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 truncate text-sm sm:text-base">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">
                      {item.address}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {item.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Medicine */}
              <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 bg-gray-50">
                  <div className="text-[#37B7AC] flex-shrink-0">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-2.174.702l-.82 1.096a2 2 0 01-3.29 0l-.82-1.096a2 2 0 00-2.174-.702l-2.387.477a2 2 0 00-1.022.547 8 8 0 1112.782 0z"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-gray-900 truncate text-sm sm:text-base">
                      {item.medicine}
                    </div>
                    <div className="text-sm font-semibold text-orange-500">
                      {item.price}
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button className="flex-1 py-2 sm:py-3 px-4 border border-red-300 rounded-lg sm:rounded-xl text-red-500 font-medium hover:bg-red-50 transition-colors text-sm sm:text-base">
                    Cancel
                  </button>
                  <button className="flex-1 py-2 sm:py-3 px-4 bg-blue-600 text-white rounded-lg sm:rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base">
                    Accept
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state for loading or no data */}
        {mockData.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No prescriptions found</h3>
            <p className="text-gray-500">There are no prescription requests at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

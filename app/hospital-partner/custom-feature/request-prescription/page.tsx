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
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-9xl mx-auto">
        <div className='flex items-center gap-2 mb-6'>
          <Link href="/pharmacy-partner" className="text-gray-700 hover:text-gray-900">
            <ArrowLeft size={26} strokeWidth={2.5} />
          </Link>
          
          <h1 className="text-2xl font-bold text-gray-900">
            Request Prescription
          </h1>
        </div>

        <div className="flex flex-row flex-wrap gap-5">
          {mockData.map((item, i) => (
            <div
              key={i}
              className="flex-1 min-w-[340px] max-w-[400px] rounded-2xl border border-orange-200 bg-white shadow-sm overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 px-5 py-4 border-b border-orange-200">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      {item.address} • {item.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Medicine */}
              <div className="p-5 space-y-4">
                <div className="flex items-center gap-3 bg-orange-50 rounded-xl px-4 py-3">
                  <div className="text-orange-600">
                    <svg
                      className="w-6 h-6"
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
                  <div>
                    <div className="font-medium text-gray-900">
                      {item.medicine}
                    </div>
                    <div className="text-sm font-semibold text-orange-600">
                      {item.price}
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 py-3 px-4 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                    Accept
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

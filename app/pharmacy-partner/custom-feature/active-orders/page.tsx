// app/active-orders/page.tsx
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type Order = {
  name: string;
  avatar: string;
  address: string;
  phone: string;
  medicine: string;
  dosage: string;
  quantity: string;
  price: string;
};

const mockOrders: Order[] = [
  {
    name: 'Ada selgiz',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Paracetamol',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Gima Byte',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Amoxilin',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Charlie CT',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Peradox',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Mizo Vao',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Metronidazol',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Jenny Wilson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Paracetamol',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Devon Lane',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Amoxilin',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Theresa Webb',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Peradox',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
  {
    name: 'Albert Flores',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120',
    address: '1901 Thornridge Cir.',
    phone: '8256****120',
    medicine: 'Metronidazol',
    dosage: '500mg',
    quantity: '(x2)',
    price: '$250',
  },
];

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 pb-10">
     <div className='flex items-center gap-2 mb-6'>
          <Link href="/pharmacy-partner" className="text-gray-700 hover:text-gray-900">
            <ArrowLeft size={26} strokeWidth={2.5} />
          </Link>
          
          <h1 className="text-2xl font-bold text-gray-900">
            Active Orders
          </h1>
        </div>

      <div className="max-w-9xl mx-auto px-4 pt-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockOrders.map((order, i) => (
            <div
              key={i}
              className="w-full rounded-2xl border-2 border-orange-400 bg-white shadow-sm overflow-hidden"
            >
              {/* Header */}
              <div className="px-5 pt-5 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-orange-300 shadow-sm flex-shrink-0">
                    <Image
                      src={order.avatar}
                      alt={order.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {order.name}
                    </h3>
                    <p className="text-sm text-gray-600 truncate">
                      ©{order.address}
                    </p>
                    <p className="text-sm text-gray-500">
                      Phone: {order.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Medicine & Price */}
              <div className="px-5 py-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="text-orange-500 mt-0.5">
                    <svg
                      className="w-5 h-5 text-[#37B7AC] "
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-800 font-medium">
                      {order.medicine} {order.dosage} {order.quantity}
                    </div>
                    <div className="text-orange-600 font-semibold mt-0.5">
                      ${order.price}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  className="w-full py-3.5 bg-blue-600 text-white font-medium rounded-xl
                           hover:bg-blue-700 active:bg-blue-800 transition-colors"
                >
                  Start Processing
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

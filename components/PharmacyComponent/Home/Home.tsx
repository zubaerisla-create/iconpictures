// app/dashboard/page.tsx
import { ArrowRight, History, Pill, PackageCheck } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">
      <div className="mx-auto max-w-9xl space-y-6">
        {/* Balance Card */}
        <div className="rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-90">My Balance</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">
                $12,000.00
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition hover:bg-white/30">
              <span>Withdraw Funds</span>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-800">Quick Actions</h2>
          
          <div className="flex flex-row flex-wrap gap-4">
            {/* View Prescription Request */}
            <Link href="/pharmacy-partner/custom-feature/request-prescription">
              <button className="group flex h-28 min-w-[300px] flex-1 items-center gap-4 rounded-xl bg-blue-600 px-6 text-left text-white shadow transition hover:bg-blue-700">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                  <Pill className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-medium">View Prescription Request</p>
                  <p className="text-sm opacity-90">Check new requests</p>
                </div>
              </button>
            </Link>


<Link href="/pharmacy-partner/custom-feature/active-orders">
    {/* Processing Orders */}
            <button className="group flex h-28 min-w-[300px] flex-1 items-center gap-4 rounded-xl bg-purple-600 px-6 text-left text-white shadow transition hover:bg-purple-700">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                <PackageCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="font-medium">Processing Orders</p>
                <p className="text-sm opacity-90">View active orders</p>
              </div>
            </button>
</Link>

        
          </div>
        </div>

        {/* Overview / Order History */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-800">Overview</h2>
          
          <div className="rounded-xl border bg-white shadow-sm">
          <Link href="/pharmacy-partner/custom-feature/order-history" >
          
            <button className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-gray-100 p-2">
                  <History className="h-5 w-5 text-gray-600" />
                </div>
                <span className="font-medium text-gray-800">Order History</span>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </button>
          </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
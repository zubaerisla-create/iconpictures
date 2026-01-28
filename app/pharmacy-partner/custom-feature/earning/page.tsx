// app/withdraw/page.tsx
'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WithdrawFundsPage() {


    const router = useRouter(); 
  const [selectedMethod, setSelectedMethod] = useState<'paystack' | 'flutterwave' | 'netapps'>('paystack');
  const [amount, setAmount] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
       <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
  <button
    onClick={() => router.back()}
    className="text-gray-700 text-2xl hover:text-gray-900"
  >
    <ArrowLeft size={28} />
  </button>

  <h1 className="text-2xl font-semibold text-gray-900">
    Withdraw Funds
  </h1>
</div>

        {/* Optional user avatar / menu icon in top right */}
        <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-600 font-medium">ZM</span>
        </button>
      </div>

      <div className="max-w-9xl mx-auto px-4 pt-6 space-y-6">
        {/* Total Earnings Card */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-blue-400 shadow-md">
          <div
            className="bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400 p-6 text-white"
            style={{
              backgroundImage: 'linear-gradient(to right, #3b82f6, #60a5fa, #22d3ee)',
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                $
              </div>
              <div>
                <p className="text-sm opacity-90">Total Earnings</p>
                <h2 className="text-3xl font-bold">$12,240</h2>
              </div>
            </div>
          </div>
          {/* Subtle dotted border effect */}
          <div className="absolute inset-0 border-2 border-blue-300/60 rounded-2xl pointer-events-none" />
        </div>

        {/* Withdrawable + Pending */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl">
                $
              </div>
              <div>
                <p className="text-sm text-gray-600">Withdraw</p>
                <p className="text-xl font-bold text-green-700">$11,660</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xl">
                !
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-xl font-bold text-orange-700">$580</p>
              </div>
            </div>
          </div>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
            Enter amount
          </label>
          <input
            id="amount"
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            placeholder="0.00"
            className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg font-medium"
          />
        </div>

        {/* Withdrawal Method */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900">Withdrawal Method</h3>

          <div className="space-y-3">
            {/* Paystack */}
            <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-400 transition-colors">
              <input
                type="radio"
                name="method"
                checked={selectedMethod === 'paystack'}
                onChange={() => setSelectedMethod('paystack')}
                className="w-5 h-5 accent-blue-600"
              />
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  P
                </div>
                <div>
                  <p className="font-medium">Paystack</p>
                  <p className="text-sm text-gray-500">Transfer to your paystack account</p>
                </div>
              </div>
            </label>

            {/* Flutterwave */}
            <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-400 transition-colors">
              <input
                type="radio"
                name="method"
                checked={selectedMethod === 'flutterwave'}
                onChange={() => setSelectedMethod('flutterwave')}
                className="w-5 h-5 accent-blue-600"
              />
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold">
                  F
                </div>
                <div>
                  <p className="font-medium">Flutterwave</p>
                  <p className="text-sm text-gray-500">Transfer to your Flutterwave account</p>
                </div>
              </div>
            </label>

            {/* Netapps */}
            <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-400 transition-colors">
              <input
                type="radio"
                name="method"
                checked={selectedMethod === 'netapps'}
                onChange={() => setSelectedMethod('netapps')}
                className="w-5 h-5 accent-blue-600"
              />
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold">
                  N
                </div>
                <div>
                  <p className="font-medium">Netapps</p>
                  <p className="text-sm text-gray-500">Transfer to your Netapps account</p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Withdraw Button */}
        <button
          disabled={!amount || Number(amount) <= 0}
          className="w-full py-4 mt-4 bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Withdraw now
        </button>
      </div>
    </div>
  );
}
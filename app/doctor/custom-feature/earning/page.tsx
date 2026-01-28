// app/earnings/page.tsx
"use client";

import { useState } from "react";
import { ArrowLeft, DollarSign, Download, Clock, X } from "lucide-react";
import Link from "next/link";

export default function EarningsPage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/doctor/setting/perfomance">
            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              <ArrowLeft size={26} strokeWidth={2.5} />
            </button>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Earnings</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-semibold">
          ZM
        </div>
      </div>

      <div className="max-w-9xl mx-auto px-4 pt-6 space-y-6">
        {/* Total Earnings Card */}
        <div className="relative rounded-2xl overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />
          <div className="relative px-6 py-10 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <DollarSign size={28} className="text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-medium opacity-90">Total Earnings</p>
                    <h2 className="text-4xl font-bold">$12,240</h2>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/30 backdrop-blur-sm rounded-full text-sm font-medium">
                  <span className="text-green-100">+18%</span>
                  <span className="text-green-50 opacity-90">this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Withdraw & Pending */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Download size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Withdraw</p>
                <p className="text-2xl font-semibold text-gray-900">$11,660</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Clock size={20} className="text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">$580</p>
              </div>
            </div>
          </div>
        </div>

        {/* Withdraw Funds Banner */}
        <button
          onClick={() => setShowWithdrawModal(true)}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm transition-colors"
        >
          <div className="flex items-center gap-3">
            <DollarSign size={24} />
            <span className="font-medium">Withdraw Funds</span>
          </div>
          <span className="text-xl">›</span>
        </button>

        {/* Earning Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Earning Breakdown</h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-800">Consultancy</span>
                <span className="font-semibold text-gray-900">$8,400</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-[71%]" />
              </div>
              <div className="text-right text-sm text-gray-600 mt-1">71%</div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-800">Follow-ups</span>
                <span className="font-semibold text-gray-900">$3,840</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500 rounded-full w-[29%]" />
              </div>
              <div className="text-right text-sm text-gray-600 mt-1">29%</div>
            </div>
          </div>
        </div>

        {/* Withdrawal History */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Withdrawal History</h2>

          <div className="space-y-4">
            {[
              { amount: 5000, date: "Nov 1, 2024", status: "Completed", color: "bg-green-100 text-green-700" },
              { amount: 4000, date: "Jan 6, 2024", status: "Pending", color: "bg-yellow-100 text-yellow-700" },
              { amount: 8000, date: "Oct 15, 2024", status: "Completed", color: "bg-green-100 text-green-700" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                    <DollarSign size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">${item.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">{item.date}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            {/* Header with close button */}
            <div className="relative px-6 pt-5 pb-3 border-b border-gray-100">
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                <X size={24} />
              </button>
              <h2 className="text-xl font-semibold text-center text-gray-900">
                Enter your Amount
              </h2>
              <p className="text-center text-sm text-gray-500 mt-1">Pay With Netapps</p>
            </div>

            {/* Amount Input */}
            <div className="px-6 pt-6 pb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter your Amount
              </label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                placeholder="0.00"
                className="w-full px-4 py-3.5 border border-blue-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 text-lg font-medium"
              />
            </div>

            {/* Payment Methods */}
            <div className="px-6 pb-8">
              <h3 className="text-base font-medium text-gray-800 mb-4 text-center">
                Select Your Payment Method
              </h3>

              <div className="space-y-3">
                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors">
                  Pay With Flutterwave
                </button>

                <button className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors">
                  Pay With Paystack
                </button>

                <button className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl transition-colors">
                  Pay With Netapps
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
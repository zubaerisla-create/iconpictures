// app/earnings/page.tsx
"use client";

import { useState } from "react";
import { ArrowLeft, DollarSign, Download, Clock, X, TrendingUp, Calendar, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EarningsPage() {
  const router = useRouter();
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleWithdraw = () => {
    if (amount && selectedPayment) {
      setShowWithdrawModal(false);
      setShowSuccessModal(true);
      setTimeout(() => {
        setShowSuccessModal(false);
        setAmount("");
        setSelectedPayment(null);
      }, 2000);
    }
  };

  const withdrawalHistory = [
    { id: 1, amount: 5000, date: "Nov 1, 2024", status: "Completed", color: "green" },
    { id: 2, amount: 4000, date: "Jan 6, 2024", status: "Pending", color: "yellow" },
    { id: 3, amount: 8000, date: "Oct 15, 2024", status: "Completed", color: "green" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3 animate-slideRight">
         
            <button onClick={()=>router.back()} className="text-gray-700 hover:text-gray-900 transition-all duration-200 hover:scale-110 active:scale-95">
              <ArrowLeft size={26} strokeWidth={2.5} />
            </button>
      
          <h1 className="text-xl font-semibold text-gray-900">Earnings</h1>
        </div>
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 animate-slideLeft">
          ZM
        </div>
      </div>

      <div className="max-w-9xl mx-auto px-4 pt-6 space-y-6">
        {/* Total Earnings Card with Advanced Animation */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl animate-fadeIn">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 animate-gradient-shift" />
          
          {/* Floating money symbols */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute top-10 left-10 text-4xl animate-float-slow">$</div>
            <div className="absolute top-20 right-16 text-3xl animate-float-medium">$</div>
            <div className="absolute bottom-10 left-1/3 text-5xl animate-float-fast">$</div>
          </div>

          <div className="relative px-6 py-10 text-white">
            <div className="flex items-start justify-between">
              <div className="animate-scaleIn">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-lg hover:scale-110 transition-transform duration-300">
                    <DollarSign size={32} className="text-white drop-shadow-md" />
                  </div>
                  <div>
                    <p className="text-lg font-medium opacity-90 drop-shadow-sm">Total Earnings</p>
                    <h2 className="text-5xl font-bold drop-shadow-lg animate-pulse-subtle">$12,240</h2>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/30 backdrop-blur-sm rounded-full text-sm font-semibold shadow-md hover:bg-green-500/40 transition-all duration-200">
                  <TrendingUp size={18} className="animate-bounce-subtle" />
                  <span className="text-green-100">+18%</span>
                  <span className="text-green-50 opacity-90">this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Withdraw & Pending Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-all duration-300 animate-slideUp hover:scale-105 cursor-pointer">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <Download size={22} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Withdraw</p>
                <p className="text-2xl font-bold text-gray-900">$11,660</p>
              </div>
            </div>
            <div className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Available
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-all duration-300 animate-slideUp hover:scale-105 cursor-pointer" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
                <Clock size={22} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Pending</p>
                <p className="text-2xl font-bold text-gray-900">$580</p>
              </div>
            </div>
            <div className="mt-2 text-xs text-orange-600 font-medium flex items-center gap-1">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              Processing
            </div>
          </div>
        </div>

        {/* Withdraw Funds Banner */}
        <button
          onClick={() => setShowWithdrawModal(true)}
          className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl px-6 py-5 flex items-center justify-between shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 animate-slideUp group"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <DollarSign size={26} />
            </div>
            <span className="font-semibold text-lg">Withdraw Funds</span>
          </div>
          <span className="text-3xl group-hover:translate-x-1 transition-transform duration-200">›</span>
        </button>

        {/* Earning Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Earning Breakdown</h2>

          <div className="space-y-6">
            <div className="group">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform duration-200" />
                  <span className="font-semibold text-gray-800">Consultancy</span>
                </div>
                <span className="font-bold text-gray-900 text-lg">$8,400</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden relative">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full w-[71%] transition-all duration-1000 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </div>
              </div>
              <div className="text-right text-sm text-gray-600 font-semibold mt-2">71%</div>
            </div>

            <div className="group">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-teal-500 rounded-full group-hover:scale-150 transition-transform duration-200" />
                  <span className="font-semibold text-gray-800">Follow-ups</span>
                </div>
                <span className="font-bold text-gray-900 text-lg">$3,840</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden relative">
                <div className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full w-[29%] transition-all duration-1000 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </div>
              </div>
              <div className="text-right text-sm text-gray-600 font-semibold mt-2">29%</div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="p-3 bg-blue-50 rounded-xl text-center">
              <div className="text-sm text-blue-700 font-medium mb-1">Avg/Consultation</div>
              <div className="text-xl font-bold text-blue-900">$84</div>
            </div>
            <div className="p-3 bg-teal-50 rounded-xl text-center">
              <div className="text-sm text-teal-700 font-medium mb-1">Avg/Follow-up</div>
              <div className="text-xl font-bold text-teal-900">$38</div>
            </div>
          </div>
        </div>

        {/* Withdrawal History */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Withdrawal History</h2>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
          </div>

          <div className="space-y-3">
            {withdrawalHistory.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-all duration-200 border border-transparent hover:border-gray-200 hover:shadow-sm animate-slideRight cursor-pointer group"
                style={{ animationDelay: `${0.5 + i * 0.05}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200 ${
                    item.color === 'green' ? 'bg-gradient-to-br from-green-400 to-green-600' : 'bg-gradient-to-br from-yellow-400 to-yellow-600'
                  }`}>
                    <DollarSign size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">${item.amount.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar size={14} className="text-gray-400" />
                      <p className="text-sm text-gray-500 font-medium">{item.date}</p>
                    </div>
                  </div>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm ${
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
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleIn">
            {/* Header */}
            <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-blue-50 to-teal-50 border-b border-gray-100">
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="absolute right-5 top-5 text-gray-500 hover:text-gray-800 transition-all duration-200 p-2 hover:bg-white/80 rounded-full active:scale-90"
              >
                <X size={24} />
              </button>
              <div className="text-center pr-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  Withdraw Funds
                </h2>
                <p className="text-sm text-gray-600 font-medium">Available: $11,660</p>
              </div>
            </div>

            {/* Amount Input */}
            <div className="px-6 pt-6 pb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Enter Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">$</span>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="0.00"
                  className="w-full pl-12 pr-4 py-4 border-2 border-blue-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 text-2xl font-bold text-gray-900 transition-all duration-200"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2 font-medium">Minimum withdrawal: $100</p>
            </div>

            {/* Payment Methods */}
            <div className="px-6 pb-8">
              <h3 className="text-base font-bold text-gray-800 mb-4">
                Select Payment Method
              </h3>

              <div className="space-y-3">
                {[
                  { name: 'Flutterwave', color: 'from-blue-600 to-blue-700', icon: '💳' },
                  { name: 'Paystack', color: 'from-orange-500 to-orange-600', icon: '💰' },
                  { name: 'Netapps', color: 'from-teal-600 to-teal-700', icon: '🏦' }
                ].map((method, index) => (
                  <button
                    key={method.name}
                    onClick={() => setSelectedPayment(method.name)}
                    className={`w-full py-4 px-5 rounded-xl font-semibold text-lg transition-all duration-300 active:scale-95 flex items-center justify-between group ${
                      selectedPayment === method.name
                        ? `bg-gradient-to-r ${method.color} text-white shadow-lg scale-105`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{method.icon}</span>
                      <span>Pay With {method.name}</span>
                    </div>
                    {selectedPayment === method.name && (
                      <CheckCircle2 size={24} className="animate-scaleIn" />
                    )}
                  </button>
                ))}
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleWithdraw}
                disabled={!amount || !selectedPayment || parseFloat(amount) < 100}
                className={`w-full mt-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 active:scale-95 shadow-lg ${
                  amount && selectedPayment && parseFloat(amount) >= 100
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Confirm Withdrawal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center animate-scaleIn max-w-sm">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle2 size={40} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Withdrawal Requested!</h3>
            <p className="text-gray-600">Your funds will be processed within 24-48 hours.</p>
          </div>
        </div>
      )}

     
    </div>
  );
}

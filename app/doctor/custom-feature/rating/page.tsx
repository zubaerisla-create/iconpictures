// app/ratings/page.tsx
"use client";

import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RatingsPage() {
  const router =  useRouter();
  const distribution = [
    { stars: 5, count: 89, percentage: 72 },
    { stars: 4, count: 25, percentage: 20 },
    { stars: 3, count: 7, percentage: 6 },
    { stars: 2, count: 2, percentage: 1.6 },
    { stars: 1, count: 1, percentage: 0.8 },
  ];

  const maxCount = Math.max(...distribution.map(d => d.count));

  const recentReviews = [
    {
      name: "Sarah Johnson",
      date: "Nov 03, 2023",
      rating: 5,
      comment: "Dr. Anderson is incredibly knowledgeable and patient. Highly recommended!",
      avatar: "/avatars/sarah.jpg",
    },
    {
      name: "John Smith",
      date: "Nov 08, 2025",
      rating: 5,
      comment: "Excellent doctor with great communication skills.",
      avatar: "/avatars/john.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          
            <button onClick={()=> router.back()} className="text-gray-700 hover:text-gray-900">
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
         
          <h1 className="text-xl font-semibold text-gray-900">Ratings</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-medium text-sm">
          ZM
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Overall Rating Card */}
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#EC4899] via-[#F59E0B] to-[#EC4899]" />
          <div className="relative px-5 py-6 text-white flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#EC4899]">4.8</div>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={8} fill="#F59E0B" stroke="#F59E0B" />
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Overall Ratings</h2>
              <p className="text-base opacity-90">124 Reviews</p>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ratings Distribution */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Ratings Distribution</h2>

            <div className="space-y-3">
              {distribution.map(item => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-8">
                    <span className="text-sm font-medium text-gray-700">{item.stars}</span>
                    <Star size={14} fill="#F59E0B" stroke="#F59E0B" />
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#F97316] rounded-full"
                      style={{ width: `${(item.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <div className="w-8 text-right text-sm text-gray-600">{item.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Performance</h2>

            <div className="space-y-4">
              {[
                { label: "Patient Satisfaction", value: 4.9, barWidth: "98%" },
                { label: "Communication", value: 4.8, barWidth: "96%" },
                { label: "Effectiveness", value: 4.7, barWidth: "94%" },
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-gray-900 text-sm">{metric.value}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            size={12}
                            fill={idx < Math.floor(metric.value) ? "#F59E0B" : "none"}
                            stroke="#F59E0B"
                            strokeWidth={2}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#F97316] rounded-full" style={{ width: metric.barWidth }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Reviews</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recentReviews.map((review, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-gray-500 text-lg font-medium bg-gradient-to-br from-purple-400 to-pink-400 text-white">${review.name[0]}</div>`;
                      }}
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{review.name}</h3>
                    <div className="flex">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          size={14}
                          fill="#F59E0B"
                          stroke="#F59E0B"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{review.date}</span>
                  <p className="mt-2 text-sm text-gray-700 leading-relaxed">{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

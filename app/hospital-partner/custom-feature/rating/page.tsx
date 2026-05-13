// app/ratings/page.tsx

import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";

export default function page() {
  const distribution = [
    { stars: 5, count: 89, percentage: 72 }, // ~72%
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
      avatar: "/avatars/sarah.jpg", // placeholder
    },
    {
      name: "John Smith",
      date: "Nov 08, 2025",
      rating: 5,
      comment: "Excellent hospital-partner with great communication skills.",
      avatar: "/avatars/john.jpg", // placeholder
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
    <Link href="/hospital-partner/setting" >
    
          <button className="text-gray-700 hover:text-gray-900">
            <ArrowLeft size={26} strokeWidth={2.5} />
          </button>
    </Link>
          <h1 className="text-xl font-semibold text-gray-900">Ratings</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-medium">
          ZM
        </div>
      </div>

      <div className="max-w-9xl mx-auto px-4 pt-6 space-y-8">
        {/* Overall Rating Card */}
        <div className="relative rounded-2xl overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-400 to-rose-400" />
          <div className="relative px-6 py-10 text-white text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <div className="text-5xl font-bold">4.8</div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={28} fill="white" stroke="white" className="drop-shadow-md" />
                  ))}
                </div>
              </div>
              <div className="text-xl font-medium mt-1">Overall Ratings</div>
              <div className="text-lg opacity-90 mt-1">124 Reviews</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ratings Distribution */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">Ratings Distribution</h2>

            <div className="space-y-4">
              {distribution.map(item => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="w-8 text-right font-medium text-gray-700">
                    {item.stars} <Star size={16} fill="#F59E0B" className="inline text-amber-500" />
                  </div>
                  <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(item.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <div className="w-10 text-right text-sm text-gray-600">{item.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">Performance</h2>

            <div className="space-y-5">
              {[
                { label: "Patient Satisfaction", value: 4.9, barWidth: "w-[98%]" },
                { label: "Communication", value: 4.8, barWidth: "w-[96%]" },
                { label: "Effectiveness", value: 4.7, barWidth: "w-[94%]" },
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-gray-900">{metric.value}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            size={16}
                            fill={idx < Math.floor(metric.value) ? "#F59E0B" : "transparent"}
                            className="text-amber-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full bg-amber-500 rounded-full ${metric.barWidth}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Recent Reviews</h2>

          <div className="space-y-6">
            {recentReviews.map((review, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    {/* Replace with real avatar */}
                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-xl font-medium">
                      {review.name[0]}
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">{review.name}</h3>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={18}
                        fill="#F59E0B"
                        className="text-amber-500"
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-gray-700 leading-relaxed">{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

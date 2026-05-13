import Link from "next/link";

// app/components/EarningsCard.tsx
export default function page() {
  return (
    <div className="w-full max-w-9xl mt-4 mx-auto bg-white rounded-lg shadow overflow-hidden">
      {/* Rating row */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors">
      

<Link href="/doctor/custom-feature/rating" >

  <div className="flex items-center gap-3">
          <span className="text-2xl">⭐</span>
          <span className="text-lg font-medium text-gray-800">Rating</span>
        </div>

</Link>

        <span className="text-gray-400 text-xl">››</span>
      </div>

      {/* Earning row */}
      <div className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 cursor-pointer transition-colors">
      

<Link href="/doctor/custom-feature/earning" >


  <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold">
            ₹
          </div>
          <span className="text-lg font-medium text-gray-800">Earning</span>
        </div>
</Link>

        <span className="text-gray-400 text-xl">››</span>
      </div>
    </div>
  );
}

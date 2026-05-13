import Link from "next/link";

// app/components/SettingsList.tsx
export default function page() {
  return (
    <div className="w-full max-w-9xl mx-auto bg-white rounded-2xl mt-4 shadow-sm overflow-hidden divide-y divide-gray-100">
      {/* Privacy & Policy */}
      <button className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors">
     <Link href="/hospital-partner/custom-feature/privacy-policy" >
     
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
            <span className="text-teal-600 text-2xl">🛡️</span>
            {/* Alternative: use lucide-react <Shield className="w-6 h-6 text-teal-600" /> */}
          </div>
          <span className="text-[17px] font-medium text-gray-900">Privacy & Policy</span>
        </div>
     </Link>
        <span className="text-gray-400 text-2xl leading-none">›</span>
      </button>

      {/* About MedLink */}
      <button className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors">
        <Link href="/hospital-partner/custom-feature/about" >
        
        
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <span className="text-blue-600 text-2xl">⚕️</span>
            {/* Alternative: <Plus className="w-6 h-6 text-blue-600" /> or your MedLink logo */}
          </div>
          <span className="text-[17px] font-medium text-gray-900">About MedLink</span>
        </div>
        
        </Link>
        <span className="text-gray-400 text-2xl leading-none">›</span>
      </button>

      {/* Help centre */}
      <button className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors">
    <Link href="/hospital-partner/custom-feature/help-centre" >
    
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <span className="text-purple-600 text-2xl">❓</span>
            {/* Alternative: <HelpCircle className="w-6 h-6 text-purple-600" /> */}
          </div>
          <span className="text-[17px] font-medium text-gray-900">Help centre</span>
        </div>
    </Link>
        <span className="text-gray-400 text-2xl leading-none">›</span>
      </button>
    </div>
  );
}

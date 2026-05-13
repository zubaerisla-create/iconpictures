// app/help-centre/page.tsx
import { ArrowLeft, ChevronDown, Mail } from 'lucide-react'
import Link from 'next/link'

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 pb-10">

      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/pharmacy-partner/setting/help-support" className="text-gray-700 hover:text-gray-900">
            <ArrowLeft size={26} strokeWidth={2.5} />
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Help Centre</h1>
        </div>

        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-semibold">
          ZM
        </div>
      </header>

      <main className="max-w-9xl mx-auto px-4 pt-6 pb-12 space-y-10">

        {/* FAQ section */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 px-1">FAQ</h2>

          <div className="space-y-3">
            <details className="group bg-white rounded-xl border border-gray-200">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none hover:bg-gray-50 transition-colors">
                <span className="font-medium text-gray-800">
                  How to reset my password?
                </span>
                <ChevronDown
                  size={20}
                  className="text-gray-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 border-t border-gray-100 text-gray-700">
                <p>
                  Go to the login screen → tap "Forgot Password?" → enter your registered email → follow the link sent to your inbox to create a new password.
                </p>
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none hover:bg-gray-50 transition-colors">
                <span className="font-medium text-gray-800">
                  How to update my profile information?
                </span>
                <ChevronDown
                  size={20}
                  className="text-gray-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 border-t border-gray-100 text-gray-700">
                <p>
                  Go to Settings → Edit Profile → update your name, photo, specialty, hospital/clinic or any other field → tap Save.
                </p>
              </div>
            </details>

            <details className="group bg-white rounded-xl border border-gray-200">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none hover:bg-gray-50 transition-colors">
                <span className="font-medium text-gray-800">
                  Payment related issues
                </span>
                <ChevronDown
                  size={20}
                  className="text-gray-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 border-t border-gray-100 text-gray-700">
                <p>
                  Check your Earnings → Withdrawal History section. If funds are pending or you face any issue, please contact support with your transaction reference number.
                </p>
              </div>
            </details>
          </div>
        </section>

        {/* Need more help */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Need More Help?
            </h2>

            <Link href="/pharmacy-partner/custom-feature/contuct-us">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 active:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Mail size={20} className="text-blue-600" />
                  </div>
                  <div>
    
                 
                    <div className="font-medium text-gray-900">Contact Us</div>
            
                    <div className="text-sm text-gray-600">Send us a message</div>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className="text-gray-400 -rotate-90"
                />
              </div>
            </Link>
          </div>
        </section>

      </main>
    </div>
  )
}

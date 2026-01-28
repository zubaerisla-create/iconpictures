// app/settings/layout.tsx
import { 
  ArrowLeft, 
  LogOut, 
  Trash2, 
  User, 
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-9xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
         
             
        
              <h1 className="text-xl font-semibold">Settings</h1>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 px-3 py-1.5 rounded-md hover:bg-blue-50 transition-colors">
                <LogOut size={16} />
                Logout
              </button>
              <button className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-800 px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors">
                <Trash2 size={16} />
                Delete account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Profile header */}
      <div className="bg-white border-b">
        <div className="max-w-9xl mx-auto px-4 py-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-2xl font-bold shadow-sm">
            DM
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Dr. Mickel</h2>
            <p className="text-gray-600 text-sm mt-1">General Practitioner</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-9xl mx-auto px-4">
          <nav className="flex space-x-1">
            <TabLink href="/doctor/setting" icon={<Settings size={18} />}>
              Account
            </TabLink>
            <TabLink href="/doctor/setting/perfomance" icon={<span className="text-lg">📈</span>}>
              Performance
            </TabLink>
            <TabLink href="/doctor/setting/help-support" icon={<span className="text-lg">🛟</span>}>
              Help & Support
            </TabLink>
          </nav>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-9xl mx-auto">
        {children}
      </div>
    </div>
  );
}

// TabLink Component for navigation
function TabLink({ 
  href, 
  children, 
  icon 
}: { 
  href: string; 
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-4 py-3 font-medium text-gray-600 hover:text-gray-900 transition-colors relative group"
    >
      {icon}
      <span>{children}</span>
      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform"></span>
    </Link>
  );
}
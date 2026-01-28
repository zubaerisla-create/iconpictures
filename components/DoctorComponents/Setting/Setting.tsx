// app/settings/page.tsx
import { 
  ChevronRight, 
  User, 
  Lock, 
  FileText,
  Mail,
  Bell,
  Shield,
  CreditCard,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function AccountSettingsPage() {
  const accountSections = [
    {
      title: "Profile Information",
      items: [
        {
          icon: <User size={20} />,
          title: "Edit Profile",
          description: "Update your personal details and contact information",
          href: "/doctor/custom-feature/edit-profile",
          iconColor: "bg-blue-100 text-blue-600"
        },
        {
          icon: <Mail size={20} />,
          title: "Email Preferences",
          description: "Manage how and when we email you",
          href: "/doctor/custom-feature/email",
          iconColor: "bg-purple-100 text-purple-600"
        },
        {
          icon: <Bell size={20} />,
          title: "Notifications",
          description: "Configure your notification settings",
          href: "/doctor/custom-feature/notifications",
          iconColor: "bg-orange-100 text-orange-600"
        },
      ]
    },

  ];

  return (
    <div className="px-4 py-6">
      <div className="max-w-9xl mx-auto space-y-8">
        {accountSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {section.items.map((item, itemIndex) => (
                <Link
                  key={itemIndex}
                  href={item.href}
                  className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${item.iconColor} flex items-center justify-center`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 group-hover:text-blue-600">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight 
                    size={20} 
                    className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-transform" 
                  />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
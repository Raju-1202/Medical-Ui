'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/UserContext';

const navigation = [
  { name: 'Overview', href: '/userdashboard', icon: '📊' },
  { name: 'My Bookings', href: '/userdashboard/bookings', icon: '📅' },
  { name: 'Test Reports', href: '/userdashboard/reports', icon: '📄' },
  { name: 'Pharmacy & Prescriptions', href: '/userdashboard/pharmacy', icon: '💊' },
  { name: 'Addresses & Location', href: '/userdashboard/addresses', icon: '📍' },
  { name: 'Settings & Profile', href: '/userdashboard/settings', icon: '⚙️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useUser();

  return (
    <div className="flex h-full w-64 flex-col overflow-y-auto bg-gray-50 border-r border-gray-200">
      <div className="flex flex-1 flex-col pb-4 pt-5">
        <nav className="mt-5 flex-1 space-y-1 bg-gray-50 px-2" aria-label="Sidebar">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md ${
                  isActive
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                } transition-colors mb-1`}
              >
                <span className="mr-3 text-xl">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex flex-shrink-0 border-t border-gray-200 p-4">
        <Link href="/" onClick={logout} className="group flex w-full flex-shrink-0 items-center px-2 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 transition-colors">
          <span className="mr-3 text-xl">🚪</span>
          Sign out
        </Link>
      </div>
    </div>
  );
}

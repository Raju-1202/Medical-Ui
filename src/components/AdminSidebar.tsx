'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/UserContext';

const navigation = [
  { name: 'Dashboard Overview', href: '/admin', icon: '📈' },
  { name: 'Test Bookings', href: '/admin/orders', icon: '📋' },
  { name: 'Pharmacy Orders', href: '/admin/pharmacy', icon: '💊' },
  { name: 'Project Setup (Catalog)', href: '/admin/catalog', icon: '⚙️' },
  { name: 'Patient Directory', href: '/admin/users', icon: '👥' },
  { name: 'Master Tracking', href: '/admin/tracking', icon: '🔍' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useUser();

  return (
    <div className="flex h-full w-72 flex-col overflow-y-auto bg-slate-900 text-white border-r border-slate-800 shadow-xl z-10 hidden md:flex">
      <div className="flex flex-shrink-0 items-center px-6 py-6 bg-slate-950 border-b border-slate-800">
        <span className="text-3xl font-black tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
          Vitalia <span className="text-teal-400 text-lg font-semibold uppercase tracking-widest ml-1">Admin</span>
        </span>
      </div>
      
      {/* Profile summary */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-4 bg-slate-900/50">
         <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500 flex items-center justify-center font-bold text-lg shadow-inner border border-teal-300/30">
            A
         </div>
         <div>
            <p className="text-sm font-medium text-white">System Administrator</p>
            <p className="text-xs text-slate-400">master@vitalia.health</p>
         </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col px-4">
        <nav className="flex-1 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/admin');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-900/50'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className={`mr-4 text-xl transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex flex-shrink-0 p-4 border-t border-slate-800 bg-slate-950">
        <Link href="/" onClick={logout} className="group flex w-full items-center px-4 py-3 text-sm font-semibold rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors">
          <span className="mr-4 text-xl">🚪</span>
          Sign out & return to Portal
        </Link>
      </div>
    </div>
  );
}

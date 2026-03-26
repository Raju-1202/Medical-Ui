'use client';

import { useUser } from '@/context/UserContext';
import Link from 'next/link';

export default function AdminOverview() {
  const { bookings, orders, catalog } = useUser();
  const pendingBookings = bookings.filter(b => b.status === 'Pending' || b.status === 'Sample Collected' || b.status === 'In Lab');
  const activeOrders = orders.filter(o => o.status !== 'Delivered');
  const totalTests = catalog.reduce((acc, cat) => acc + cat.tests.length, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">System Overview</h1>
        <div className="flex items-center gap-3">
          <span className="flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-500">System running</span>
        </div>
      </div>
      
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/orders" className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl">📋</span>
          </div>
          <dt className="truncate text-sm font-semibold text-slate-500 group-hover:text-teal-600 transition-colors uppercase tracking-wider relative z-10">Active Bookings</dt>
          <dd className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 relative z-10">
            {pendingBookings.length}
          </dd>
        </Link>
        <Link href="/admin/pharmacy" className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl">💊</span>
          </div>
          <dt className="truncate text-sm font-semibold text-slate-500 group-hover:text-amber-600 transition-colors uppercase tracking-wider relative z-10">Pending Rx Orders</dt>
          <dd className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 relative z-10">
            {activeOrders.length}
          </dd>
        </Link>
        <Link href="/admin/users" className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl">👥</span>
          </div>
          <dt className="truncate text-sm font-semibold text-slate-500 group-hover:text-blue-600 transition-colors uppercase tracking-wider relative z-10">Registered Patients</dt>
          <dd className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 relative z-10">1</dd>
        </Link>
        <Link href="/admin/catalog" className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl">🧪</span>
          </div>
          <dt className="truncate text-sm font-semibold text-slate-500 group-hover:text-purple-600 transition-colors uppercase tracking-wider relative z-10">Total Lab Tests</dt>
          <dd className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 relative z-10">{totalTests}</dd>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Recent Booking Activity</h2>
          <div className="space-y-4">
             {bookings.slice(0, 4).map(b => (
               <div key={b.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg">
                 <div>
                   <p className="text-sm font-bold text-slate-800 truncate max-w-[200px]">{b.service}</p>
                   <p className="text-xs text-slate-500">{b.date} {b.time ? `• ${b.time}` : ''}</p>
                 </div>
                 <span className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                   b.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 
                   b.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                   'bg-blue-50 text-blue-700 border-blue-200'
                 }`}>
                   {b.status}
                 </span>
               </div>
             ))}
             {bookings.length === 0 && <p className="text-sm text-slate-500">No recent activity.</p>}
          </div>
          <Link href="/admin/orders" className="block w-full text-center mt-4 text-sm font-semibold text-teal-600 hover:text-teal-700">View All Actions →</Link>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-md border border-slate-700 text-white relative overflow-hidden">
          <div className="absolute -right-10 -top-10 opacity-10">
             <span className="text-9xl">⚙️</span>
          </div>
          <h2 className="text-lg font-bold mb-2 relative z-10">Project Configuration</h2>
          <p className="text-sm text-slate-300 mb-6 max-w-xs relative z-10">Manage the core parameters of your unified healthcare application from the Admin Portal.</p>
          <div className="space-y-3 relative z-10">
            <Link href="/admin/catalog" className="flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors group">
              <span className="text-sm font-medium">Update Test Catalog</span>
              <span className="text-teal-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link href="/admin/orders" className="flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors group">
              <span className="text-sm font-medium">Manage Booking Workflow</span>
              <span className="text-teal-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <div className="flex items-center justify-between p-3 bg-white/5 opacity-50 cursor-not-allowed rounded-lg">
              <span className="text-sm font-medium">Location Mapping (Coming Soon)</span>
              <span className="text-slate-500">🔒</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

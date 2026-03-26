'use client';

import { useUser } from '@/context/UserContext';
import Link from 'next/link';

export default function DashboardOverview() {
  const { profile, bookings, orders } = useUser();
  const upcomingBookings = bookings.filter(b => ['Pending', 'Sample Collected', 'In Lab'].includes(b.status));
  const activeOrders = orders.filter(o => o.status !== 'Delivered');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Welcome back, {profile.name.split(' ')[0]}!</h1>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Link href="/userdashboard/bookings" className="overflow-hidden rounded-xl bg-white px-4 py-5 shadow-sm border border-gray-100 sm:p-6 hover:shadow-md transition-shadow group">
          <dt className="truncate text-sm font-medium text-gray-500 group-hover:text-teal-600 transition-colors">Next Scheduled Test</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-teal-600">
            {upcomingBookings.length > 0 ? `${upcomingBookings[0].date}` : 'None'}
          </dd>
        </Link>
        <Link href="/userdashboard/reports" className="overflow-hidden rounded-xl bg-white px-4 py-5 shadow-sm border border-gray-100 sm:p-6 hover:shadow-md transition-shadow group">
          <dt className="truncate text-sm font-medium text-gray-500 group-hover:text-teal-600 transition-colors">Pending Reports</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-teal-600">2 Unread</dd>
        </Link>
        <Link href="/userdashboard/pharmacy" className="overflow-hidden rounded-xl bg-white px-4 py-5 shadow-sm border border-gray-100 sm:p-6 hover:shadow-md transition-shadow group">
          <dt className="truncate text-sm font-medium text-gray-500 group-hover:text-teal-600 transition-colors">Medicine Orders</dt>
          <dd className="mt-1 text-2xl font-semibold tracking-tight text-teal-600">
            {activeOrders.length > 0 ? activeOrders[0].status : 'No active orders'}
          </dd>
        </Link>
      </div>

      {/* Recent Activity Timeline */}
      <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">Recent Activity</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <ul role="list" className="space-y-6">
          <li className="relative flex gap-x-4">
            <div className="absolute left-0 top-0 flex w-6 justify-center -bottom-6">
               <div className="w-px bg-gray-200"></div>
            </div>
            <div className="relative flex h-6 w-6 flex-none items-center justify-center bg-white">
              <div className="h-2 w-2 rounded-full ring-1 ring-gray-300 bg-teal-600"></div>
            </div>
            <p className="flex-auto py-0.5 text-sm leading-5 text-gray-500">
              <span className="font-medium text-gray-900">Signed in</span> from a new device.
            </p>
            <time className="flex-none py-0.5 text-xs leading-5 text-gray-500">Just now</time>
          </li>
          <li className="relative flex gap-x-4">
            <div className="absolute left-0 top-0 flex w-6 justify-center -bottom-6">
               <div className="w-px bg-gray-200"></div>
            </div>
            <div className="relative flex h-6 w-6 flex-none items-center justify-center bg-white">
              <div className="h-2 w-2 rounded-full ring-1 ring-gray-300 bg-gray-300"></div>
            </div>
            <p className="flex-auto py-0.5 text-sm leading-5 text-gray-500">
              <span className="font-medium text-gray-900">Report Uploaded</span> for Complete Blood Count.
            </p>
            <time className="flex-none py-0.5 text-xs leading-5 text-gray-500">Yesterday</time>
          </li>
          <li className="relative flex gap-x-4">
            <div className="relative flex h-6 w-6 flex-none items-center justify-center bg-white">
              <div className="h-2 w-2 rounded-full ring-1 ring-gray-300 bg-gray-300"></div>
            </div>
            <p className="flex-auto py-0.5 text-sm leading-5 text-gray-500">
              <span className="font-medium text-gray-900">Medicine Delivered:</span> Monthly Hypertension Meds.
            </p>
            <time className="flex-none py-0.5 text-xs leading-5 text-gray-500">Last Week</time>
          </li>
        </ul>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useUser } from '@/context/UserContext';

export default function MyBookings() {
  const { bookings, cancelBooking } = useUser();
  const upcomingBookings = bookings.filter(b => ['Pending', 'Sample Collected', 'In Lab'].includes(b.status));
  const pastBookings = bookings.filter(b => ['Completed', 'Cancelled'].includes(b.status));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
        <Link href="/book-slot" className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors">
          Book New Test
        </Link>
      </div>

      {/* Upcoming Bookings */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming</h2>
        {upcomingBookings.length === 0 ? (
          <p className="text-gray-500 italic">No upcoming bookings.</p>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map(b => (
              <div key={b.id} className="bg-teal-50 border border-teal-100 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between shadow-sm">
                <div>
                  <h3 className="text-lg font-medium text-teal-900">{b.service}</h3>
                  <p className="text-teal-700 mt-1">{b.date} {b.time ? `- ${b.time}` : ''}</p>
                  <p className="text-sm text-teal-600 mt-2">Booking ID: {b.id}</p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <button onClick={() => cancelBooking(b.id)} className="text-sm font-semibold text-red-600 hover:text-red-700 bg-white px-4 py-2 rounded-md shadow-sm border border-red-100 transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">History</h2>
        {pastBookings.length === 0 ? (
          <p className="text-gray-500 italic">No past bookings.</p>
        ) : (
          <div className="overflow-hidden bg-white shadow-sm ring-1 ring-gray-200 rounded-xl">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">Test Taken</th>
                  <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pastBookings.map(b => (
                  <tr key={b.id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{b.service}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{b.date}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${b.status === 'Completed' ? 'bg-green-50 text-green-700 ring-green-600/20' : 'bg-red-50 text-red-700 ring-red-600/20'}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

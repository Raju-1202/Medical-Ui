'use client';

import { useUser, BookingStatus } from '@/context/UserContext';
import Link from 'next/link';

const columns: { title: string; status: BookingStatus; color: string }[] = [
  { title: 'Pending', status: 'Pending', color: 'bg-slate-100 border-slate-200' },
  { title: 'Sample Collected', status: 'Sample Collected', color: 'bg-blue-50 border-blue-200' },
  { title: 'In Lab', status: 'In Lab', color: 'bg-purple-50 border-purple-200' },
  { title: 'Completed', status: 'Completed', color: 'bg-green-50 border-green-200' }
];

export default function OrdersKanban() {
  const { bookings, updateBookingStatus } = useUser();
  const activeBookings = bookings.filter(b => b.status !== 'Cancelled');

  return (
    <div className="h-full flex flex-col max-w-[1400px] mx-auto min-h-[80vh]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Order Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage the lifecycle of lab test bookings. Kanban drag & drop visualizer.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-1.5 flex shadow-sm">
           <button className="bg-slate-100 text-slate-800 text-sm font-semibold px-3 py-1.5 rounded-md shadow-sm">Kanban</button>
           <button className="text-slate-500 hover:text-slate-800 text-sm font-medium px-3 py-1.5 rounded-md transition-colors">List View</button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 snap-x">
        {columns.map(col => {
          const colBookings = activeBookings.filter(b => b.status === col.status);
          return (
            <div key={col.status} className={`flex flex-col w-80 shrink-0 rounded-2xl border ${col.color} overflow-hidden shadow-sm snap-start`}>
              <div className="p-4 border-b border-inherit bg-white/60 backdrop-blur-md flex justify-between items-center">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${col.status === 'Completed' ? 'bg-green-500' : col.status === 'In Lab' ? 'bg-purple-500' : col.status === 'Sample Collected' ? 'bg-blue-500' : 'bg-slate-400'}`}></div>
                  {col.title}
                </h3>
                <span className="bg-white px-2.5 py-1 rounded-full text-xs font-bold text-slate-600 shadow-sm border border-slate-200">
                  {colBookings.length}
                </span>
              </div>
              <div className="flex-1 p-3 overflow-y-auto space-y-3">
                 {colBookings.length === 0 && (
                   <div className="h-32 border-2 border-dashed border-slate-300/50 rounded-xl flex items-center justify-center p-4 text-center">
                     <span className="text-sm text-slate-400 font-medium">No orders in this stage</span>
                   </div>
                 )}
                 {colBookings.map(b => (
                   <div key={b.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-teal-300 transition-all group relative">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">#{b.id.toUpperCase()}</span>
                        <Link href={`/admin/orders/${b.id}`} className="opacity-0 group-hover:opacity-100 text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded transition-opacity border border-teal-100 shadow-sm absolute right-4 top-4 z-10">
                           Details ↗
                        </Link>
                      </div>
                      <p className="font-bold text-slate-800 text-sm leading-snug mb-3 line-clamp-3 overflow-hidden">{b.service}</p>
                      
                      <div className="flex flex-col text-xs text-slate-500 gap-2 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100 shadow-inner">
                         <div className="flex justify-between items-center">
                           <span className="font-bold text-slate-700">👤 {b.patientName}</span>
                           <span className="font-bold text-slate-500">{b.date} • {b.time ? b.time.split(' ')[0] : ''}</span>
                         </div>
                         <div className="flex items-start gap-1 leading-tight mt-1 pt-2 border-t border-slate-200">
                           <span className="mt-0.5">📍</span>
                           <span className="line-clamp-2" title={b.address}>{b.address}</span>
                         </div>
                      </div>

                      {/* Quick Status Actions */}
                      <div className="pt-3 border-t border-slate-100 flex gap-2">
                        {col.status === 'Pending' && <button onClick={() => updateBookingStatus(b.id, 'Sample Collected')} className="flex-1 bg-blue-50 border border-blue-100 hover:bg-blue-100 hover:border-blue-200 text-blue-700 text-xs font-bold py-2 rounded-lg transition-all shadow-sm">Assign & Collect</button>}
                        {col.status === 'Sample Collected' && <button onClick={() => updateBookingStatus(b.id, 'In Lab')} className="flex-1 bg-purple-50 border border-purple-100 hover:bg-purple-100 hover:border-purple-200 text-purple-700 text-xs font-bold py-2 rounded-lg transition-all shadow-sm">Transit to Lab</button>}
                        {col.status === 'In Lab' && <Link href={`/admin/orders/${b.id}`} className="flex-1 text-center bg-teal-50 border border-teal-100 hover:bg-teal-100 hover:border-teal-200 text-teal-700 text-xs font-bold py-2 rounded-lg transition-all shadow-sm">Upload Report</Link>}
                        {col.status === 'Completed' && <div className="flex-1 flex justify-center items-center gap-1.5 text-center text-green-600 text-xs font-bold py-1.5"><span className="bg-green-100 p-1 rounded-full text-[10px]">✓</span> Completed</div>}
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

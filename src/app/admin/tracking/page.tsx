'use client';

import { useUser } from '@/context/UserContext';
import { useState, useMemo } from 'react';
import Link from 'next/link';

type TrackingType = 'Lab Test' | 'Pharmacy Rx';

interface UnifiedOrder {
  id: string;
  type: TrackingType;
  patientName: string;
  title: string;
  date: string;
  status: string;
  address: string;
  originalLink: string;
}

export default function MasterTracking() {
  const { bookings, orders } = useUser();
  const [filterType, setFilterType] = useState<'All' | TrackingType>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const unifiedList: UnifiedOrder[] = useMemo(() => {
    const bList: UnifiedOrder[] = bookings.map(b => ({
      id: b.id.toUpperCase(),
      type: 'Lab Test',
      patientName: b.patientName,
      title: b.service,
      date: b.date,
      status: b.status,
      address: b.address,
      originalLink: `/admin/orders/${b.id}`
    }));

    const oList: UnifiedOrder[] = orders.map(o => ({
      id: o.id,
      type: 'Pharmacy Rx',
      patientName: o.patientName,
      title: o.name,
      date: o.date,
      status: o.status,
      address: o.address,
      originalLink: `/admin/pharmacy`
    }));

    return [...bList, ...oList];
  }, [bookings, orders]);

  const filteredList = unifiedList.filter(item => {
    if (filterType !== 'All' && item.type !== filterType) return false;
    if (filterStatus !== 'All' && item.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return item.patientName.toLowerCase().includes(q) || 
             item.id.toLowerCase().includes(q) ||
             item.title.toLowerCase().includes(q);
    }
    return true;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Completed' || status === 'Delivered') return 'bg-green-50 text-green-700 ring-green-600/20';
    if (status === 'Cancelled') return 'bg-red-50 text-red-700 ring-red-600/20';
    if (status === 'Pending' || status === 'Reviewing') return 'bg-slate-100 text-slate-700 ring-slate-500/20';
    return 'bg-blue-50 text-blue-700 ring-blue-600/20';
  };

  const totalPages = Math.max(1, Math.ceil(filteredList.length / itemsPerPage));
  const paginatedList = filteredList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto min-h-[80vh]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Master Tracking</h1>
          <p className="text-sm text-slate-500 mt-1">Unified view of all Lab Tests and Pharmacy Orders with advanced filtering.</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 flex shadow-sm items-center gap-2">
           <span className="text-sm font-semibold text-slate-500 px-3">Total Records: {unifiedList.length}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative w-full sm:flex-1">
           <input 
             type="text" 
             placeholder="Search by Patient Name, ID, or Service..." 
             value={searchQuery}
             onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
             className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm px-3 py-2.5 border bg-slate-50"
           />
           <span className="absolute right-3 top-2.5 text-slate-400">🔍</span>
        </div>
        
        <select value={filterType} onChange={e => { setFilterType(e.target.value as any); setCurrentPage(1); }} className="block w-full sm:w-48 rounded-lg border-slate-300 shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm py-2.5 px-3 border bg-slate-50">
          <option value="All">All Types</option>
          <option value="Lab Test">Lab Tests Only</option>
          <option value="Pharmacy Rx">Pharmacy Rx</option>
        </select>

        <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setCurrentPage(1); }} className="block w-full sm:w-48 rounded-lg border-slate-300 shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm py-2.5 px-3 border bg-slate-50">
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Sample Collected">Sample Collected</option>
          <option value="In Lab">In Lab</option>
          <option value="Completed">Completed</option>
          <option value="Reviewing">Reviewing (Rx)</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden flex-1">
        <div className="overflow-x-auto">
           <table className="min-w-full divide-y divide-slate-200">
             <thead className="bg-slate-50">
               <tr>
                 <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Order ID</th>
                 <th className="px-3 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                 <th className="px-3 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient Name / Address</th>
                 <th className="px-3 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Service / Details</th>
                 <th className="px-3 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                 <th className="relative py-3.5 pl-3 pr-4 sm:pr-6"><span className="sr-only">Actions</span></th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-200 bg-white">
               {paginatedList.length === 0 ? (
                 <tr>
                   <td colSpan={6} className="py-12 text-center text-slate-500 text-sm italic">No records found matching your filters.</td>
                 </tr>
               ) : paginatedList.map((item, idx) => (
                 <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                   <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-mono font-bold text-slate-600">{item.id}</td>
                   <td className="whitespace-nowrap px-3 py-4 text-sm">
                     <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-bold ring-1 ring-inset ${item.type === 'Lab Test' ? 'bg-purple-50 text-purple-700 ring-purple-600/20' : 'bg-amber-50 text-amber-700 ring-amber-600/20'}`}>
                       {item.type === 'Lab Test' ? '🧪 ' : '💊 '}{item.type}
                     </span>
                   </td>
                   <td className="px-3 py-4 text-sm text-slate-500">
                      <div className="font-bold text-slate-900 mb-0.5">{item.patientName}</div>
                      <div className="text-xs max-w-[250px] leading-tight" title={item.address}>📍 {item.address}</div>
                   </td>
                   <td className="px-3 py-4 text-sm text-slate-900 font-medium">
                     <div className="line-clamp-2 max-w-[300px]" title={item.title}>{item.title}</div>
                     <div className="text-xs text-slate-500 mt-1 font-normal">{item.date}</div>
                   </td>
                   <td className="whitespace-nowrap px-3 py-4 text-sm">
                     <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${getStatusColor(item.status)}`}>
                        {item.status}
                     </span>
                   </td>
                   <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6 border-l border-transparent group-hover:border-slate-100">
                     <Link href={item.originalLink} className="text-teal-600 hover:text-teal-900 bg-teal-50 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all font-bold tracking-wide">
                       Manage →
                     </Link>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
        
        {/* Pagination Controls */}
        {filteredList.length > 0 && (
          <div className="bg-white px-4 py-3 border-t border-slate-200 sm:px-6 flex items-center justify-between">
             <div className="flex-1 flex justify-between sm:hidden">
                <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50">Previous</button>
                <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className="ml-3 relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50">Next</button>
             </div>
             <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
               <div>
                 <p className="text-sm text-slate-700">
                   Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredList.length)}</span> of <span className="font-medium">{filteredList.length}</span> results
                 </p>
               </div>
               <div>
                 <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                   <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50">
                      <span className="sr-only">Previous</span>
                      <span>←</span>
                   </button>
                   {Array.from({ length: totalPages }).map((_, i) => (
                      <button key={i} onClick={() => setCurrentPage(i + 1)} className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === i + 1 ? 'z-10 bg-teal-50 border-teal-500 text-teal-600' : 'bg-white border-slate-300 text-slate-500 hover:bg-slate-50'}`}>
                        {i + 1}
                      </button>
                   ))}
                   <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50">
                      <span className="sr-only">Next</span>
                      <span>→</span>
                   </button>
                 </nav>
               </div>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}

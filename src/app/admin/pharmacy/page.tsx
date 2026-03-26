'use client';

import { useUser, Order } from '@/context/UserContext';
import { useState } from 'react';
import Link from 'next/link';

const columns: { title: string; status: Order['status']; color: string; icon: string }[] = [
  { title: 'Prescriptions Review', status: 'Reviewing', color: 'bg-amber-50 border-amber-200', icon: '🩺' },
  { title: 'Out for Delivery', status: 'Out for Delivery', color: 'bg-blue-50 border-blue-200', icon: '🚚' },
  { title: 'Delivered', status: 'Delivered', color: 'bg-green-50 border-green-200', icon: '📦' }
];

export default function PharmacyAdmin() {
  const { orders, updateOrderStatus } = useUser();
  const [selectedRx, setSelectedRx] = useState<Order | null>(null);

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto min-h-[80vh]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Pharmacy Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Review uploaded prescriptions and manage medication dispatches.</p>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 snap-x">
        {columns.map(col => {
          const colOrders = orders.filter(o => o.status === col.status || (col.status === 'Out for Delivery' && o.status === 'En Route'));
          return (
            <div key={col.status} className={`flex flex-col w-96 shrink-0 rounded-2xl border ${col.color} overflow-hidden shadow-sm snap-start`}>
              <div className="p-4 border-b border-inherit bg-white/60 backdrop-blur-md flex justify-between items-center">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <span className="text-xl">{col.icon}</span>
                  {col.title}
                </h3>
                <span className="bg-white px-2.5 py-1 rounded-full text-xs font-bold text-slate-600 shadow-sm border border-slate-200">
                  {colOrders.length}
                </span>
              </div>
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                 {colOrders.length === 0 && (
                   <div className="h-32 border-2 border-dashed border-slate-300/50 rounded-xl flex items-center justify-center p-4 text-center">
                     <span className="text-sm text-slate-400 font-medium">No active orders here.</span>
                   </div>
                 )}
                 {colOrders.map(o => (
                   <div key={o.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 min-h-[140px] flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">{o.id}</span>
                          <span className="text-xs text-slate-400">{o.date}</span>
                        </div>
                        <p className="font-bold text-slate-800 text-sm leading-snug mb-3">{o.name}</p>
                        <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 text-xs text-slate-600 mb-4">
                           <p className="font-bold text-slate-800 mb-1">👤 {o.patientName}</p>
                           <p className="flex items-start gap-1 leading-tight"><span className="mt-0.5">📍</span>{o.address}</p>
                        </div>
                      </div>

                      {/* Quick Status Actions */}
                      <div className="pt-3 border-t border-slate-100 flex gap-2">
                        {col.status === 'Reviewing' && (
                           <>
                             <button onClick={() => setSelectedRx(o)} className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold py-2 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1"><span>📄</span> View Rx</button>
                             <button onClick={() => updateOrderStatus(o.id, 'Out for Delivery')} className="flex-1 bg-blue-600 border border-blue-700 hover:bg-blue-700 hover:border-blue-800 text-white text-xs font-bold py-2 rounded-lg transition-all shadow-sm flex justify-center items-center gap-1"><span>🚀</span> Dispatch</button>
                           </>
                        )}
                        {col.status === 'Out for Delivery' && <button onClick={() => updateOrderStatus(o.id, 'Delivered')} className="w-full bg-green-600 hover:bg-green-700 hover:border-green-800 text-white text-xs font-bold py-2 rounded-lg transition-all shadow-sm border border-green-700">Mark Delivered</button>}
                        {col.status === 'Delivered' && <div className="w-full text-center text-green-600 text-xs font-bold py-1.5 flex items-center justify-center gap-1"><span className="bg-green-100 rounded-full w-5 h-5 flex items-center justify-center text-[10px]">✓</span> Completed</div>}
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Rx Document Viewer Modal */}
      {selectedRx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedRx(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
             
             {/* Header */}
             <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
               <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">📄 Prescription Viewer</h3>
                  <p className="text-sm text-slate-500 mt-0.5">Order ID: <span className="font-mono">{selectedRx.id}</span> • Patient: <span className="font-semibold text-slate-700">{selectedRx.patientName}</span></p>
               </div>
               <button onClick={() => setSelectedRx(null)} className="text-slate-400 hover:text-slate-600 bg-white hover:bg-slate-100 rounded-full p-2 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
             </div>

             {/* Document Body (Mock) */}
             <div className="flex-1 p-6 bg-slate-100/50 overflow-y-auto">
                <div className="bg-white border border-slate-200 shadow-sm rounded-xl min-h-[400px] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                   
                   <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-400 to-blue-500"></div>
                   
                   <div className="w-20 h-20 bg-teal-50 text-teal-500 rounded-full flex items-center justify-center mb-6 shadow-inner border border-teal-100">
                     <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                   </div>
                   
                   <h4 className="text-xl font-bold text-slate-800 mb-2 font-mono tracking-tight">{selectedRx.name.replace('Prescription: ', '')}</h4>
                   <p className="text-slate-500 max-w-md text-sm mb-8">This is a secure mock viewport for the uploaded medical document. In a production environment, the actual decrypted PDF or high-resolution Image would render here for pharmacist verification.</p>
                   
                   <div className="grid grid-cols-2 gap-4 w-full max-w-md text-left text-sm bg-slate-50 border border-slate-100 p-4 rounded-xl">
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Delivering To</span>
                        <span className="font-medium text-slate-700">{selectedRx.address}</span>
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Upload Date</span>
                        <span className="font-medium text-slate-700">{selectedRx.date}</span>
                      </div>
                   </div>

                </div>
             </div>

             {/* Footer Actions */}
             <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
               <button onClick={() => setSelectedRx(null)} className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg shadow-sm transition-colors">Close Viewer</button>
               <button onClick={() => { updateOrderStatus(selectedRx.id, 'Out for Delivery'); setSelectedRx(null); }} className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors flex items-center gap-2">
                 <span>🚀</span> Approve & Dispatch
               </button>
             </div>

          </div>
        </div>
      )}

    </div>
  );
}

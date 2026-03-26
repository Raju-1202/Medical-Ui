'use client';

import { useUser } from '@/context/UserContext';
import { useState } from 'react';
import Link from 'next/link';

export default function Pharmacy() {
  const { orders, addOrder, profile, addresses } = useUser();
  const [uploading, setUploading] = useState(false);

  const primaryAddress = addresses.find(a => a.isPrimary) || addresses[0];
  const [patientName, setPatientName] = useState(profile?.name || '');
  const [address, setAddress] = useState(primaryAddress ? `${primaryAddress.street}, ${primaryAddress.city}` : '');

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!patientName.trim() || (!address.trim() && address !== 'New Address')) {
       alert("Please ensure Patient Name and Delivery Address are filled out below.");
       e.target.value = '';
       return;
    }

    if (e.target.files && e.target.files.length > 0) {
      setUploading(true);
      setTimeout(() => {
        addOrder('Prescription: ' + e.target.files![0].name, patientName, address);
        setUploading(false);
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Pharmacy & Medicines</h1>
      </div>

      {/* Upload Prescription Section */}
      <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-2xl shadow-lg p-6 sm:p-8 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 opacity-10">
            <span className="text-9xl">💊</span>
         </div>
         <h2 className="text-2xl font-bold mb-4 relative z-10 text-center">Upload Your Prescription</h2>
         <p className="text-teal-100 mb-8 max-w-2xl mx-auto relative z-10 text-center">
           Save a trip to the pharmacy. Upload a valid prescription, and our pharmacists will review and deliver your medicines straight to your door.
         </p>
         
         <div className="mx-auto max-w-2xl bg-white rounded-xl p-6 shadow-sm relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Patient Name *</label>
                 <input type="text" value={patientName} onChange={e => setPatientName(e.target.value)} className="block w-full rounded-md border-gray-300 focus:ring-teal-500 focus:border-teal-500 sm:text-sm text-gray-900 px-3 py-2 border bg-gray-50" />
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Delivery Address *</label>
                 {addresses.length > 0 ? (
                    <select value={address} onChange={(e) => setAddress(e.target.value)} className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2 px-3 border bg-gray-50 text-gray-900">
                      {addresses.map(a => (
                        <option key={a.id} value={`${a.street}, ${a.city}`}>{a.type} - {a.street}</option>
                      ))}
                      <option value="New Address">New Address...</option>
                    </select>
                  ) : (
                    <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter full address" className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2 px-3 border bg-gray-50 text-gray-900" />
                  )}
                  {address === 'New Address' && (
                    <input type="text" autoFocus onChange={(e) => setAddress(e.target.value)} placeholder="Typing exact address..." className="mt-2 block w-full rounded-md border-teal-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2 px-3 border text-gray-900 ring-1 ring-teal-500" />
                  )}
              </div>
            </div>

            <label className={`block w-full border-2 border-dashed ${uploading ? 'border-teal-400 bg-teal-50' : 'border-gray-300 hover:border-teal-400 hover:bg-teal-50'} rounded-xl p-8 cursor-pointer transition-colors relative text-center`}>
              <input type="file" className="sr-only" onChange={handleUpload} accept=".pdf,.png,.jpg" disabled={uploading} />
              {uploading ? (
                <div className="space-y-4">
                   <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                   <span className="text-teal-700 font-semibold block">Encrypting, Uploading & Placing Order...</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="text-4xl block">📄</span>
                  <span className="text-teal-600 font-bold block">Click to upload valid prescription</span>
                  <span className="text-gray-400 text-xs block">Support for PDF, JPG, PNG format</span>
                </div>
              )}
            </label>
         </div>
      </div>

      {/* Medicine Orders Tracker */}
      <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center border-b border-gray-200">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Active Dispenses & Orders</h3>
        </div>
        <div className="bg-white">
           {orders.length === 0 ? (
             <div className="p-8 text-center text-gray-500 italic">No recent pharmacy orders.</div>
           ) : (
             <table className="min-w-full divide-y divide-gray-300">
               <thead className="bg-gray-50">
                 <tr>
                   <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">Order ID</th>
                   <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Medication / Prescription</th>
                   <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Order Date</th>
                   <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 bg-white">
                 {orders.map((order, idx) => (
                   <tr key={idx} className="hover:bg-gray-50 transition-colors">
                     <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-mono font-medium text-gray-500">{order.id}</td>
                     <td className="px-3 py-4 text-sm text-gray-900 font-medium">
                       {order.name.startsWith('Prescription:') ? (
                          <span className="flex items-center gap-2">📄 <span className="underline decoration-teal-300 decoration-2 underline-offset-2">{order.name}</span></span>
                       ) : (
                          order.name
                       )}
                     </td>
                     <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{order.date}</td>
                     <td className="whitespace-nowrap px-3 py-4 text-sm">
                       <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                          order.status === 'Delivered' ? 'bg-green-50 text-green-700 ring-green-600/20' : 
                          order.status === 'Out for Delivery' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                          'bg-yellow-50 text-yellow-800 ring-yellow-600/20'
                       }`}>
                          {order.status}
                       </span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           )}
        </div>
      </div>
    </div>
  );
}

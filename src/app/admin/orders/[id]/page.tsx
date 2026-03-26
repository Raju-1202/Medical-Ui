'use client';

import { useUser, BookingStatus } from '@/context/UserContext';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

const mockPdfBase64 = "data:application/pdf;base64,JVBERi0xLjcKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAvTWVkaWFCb3ggWyAwIDAgMjAwIDIwMCBdCiAgL0NvdW50IDEKICAvS2lkcyBbIDMgMCBSIF0KPj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL1Jlc291cmNlcyA8PAogICAgL0ZvbnQgPDwKICAgICAgL0YxIDQgMCBSCj4+CiAgPj4KICAvQ29udGVudHMgNSAwIFIKPj4KZW5kb2JqCgo0IDAgb2JqCjw8CiAgL1R5cGUgL0ZvbnQKICAvU3VidHlwZSAvVHlwZTEKICAvQmFzZUZvbnQgL1RpbWVzLVJvbWFuCj4+CmVuZG9iagoKNSAwIG9iago8PAogIC9MZW5ndGggMjIKPj4Kc3RyZWFtCkJUCjcwIDUwIFRECi9GMSAxMiBUZgooSGVsbG8sIHdvcmxkISkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDEwIDAwMDAwIG4gCjAwMDAwMDAwNjcgMDAwMDAgbiAKMDAwMDAwMDE1NSAwMDAwMCBuIAowMDAwMDAwMjYzIDAwMDAwIG4gCjAwMDAwMDAzNTEgMDAwMDAgbiAKdHJhaWxlcgo8PAogIC9TaXplIDYKICAvUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKNDI0CiUlRU9GCg==";

export default function OrderDetails() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const { bookings, updateBookingStatus, attachReportToBooking, profile } = useUser();
  const booking = bookings.find(b => b.id === id);
  const [uploading, setUploading] = useState(false);

  if (!booking) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-white rounded-3xl shadow-sm border border-slate-200">
        <span className="text-6xl mb-4">🔍</span>
        <h2 className="text-2xl font-bold text-slate-700">Order not found</h2>
        <p className="text-slate-500 mt-2 mb-6">The ID #{id} doesn't match any active bookings.</p>
        <Link href="/admin/orders" className="text-white font-semibold bg-slate-900 px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors">Return to Orders</Link>
      </div>
    );
  }

  const handleUploadReport = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploading(true);
      const file = e.target.files[0];
      setTimeout(() => {
        attachReportToBooking(id, file.name, mockPdfBase64);
        setUploading(false);
        alert(`Report ${file.name} uploaded successfully. The patient dashboard has been updated.`);
        // router.push('/admin/orders'); // Stay on page to see result
      }, 1500);
    }
  };

  const steps = ['Pending', 'Sample Collected', 'In Lab', 'Completed'];
  const currentStepIndex = steps.indexOf(booking.status);

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm font-medium text-slate-500 mb-6">
        <Link href="/admin/orders" className="hover:text-slate-900 transition-colors">Orders</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">#{booking.id.toUpperCase()}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Column: Details */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-10 -mt-10 border-b border-l border-slate-100"></div>
             
             <div className="flex items-center justify-between mb-6 relative z-10">
               <div>
                 <h1 className="text-3xl font-black text-slate-900">Order Details</h1>
                 <p className="text-sm font-mono text-slate-500 bg-slate-100 inline-block px-2 py-1 rounded mt-1">ID: {booking.id.toUpperCase()}</p>
               </div>
               <span className={`px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm ${
                   booking.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 
                   booking.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                   'bg-blue-50 text-blue-700 border-blue-200'
                 }`}>
                 {booking.status}
               </span>
             </div>

             <div className="space-y-6 relative z-10">
               <div className="pb-6 border-b border-slate-100">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Requested Service</p>
                 <p className="text-xl font-semibold text-slate-800 leading-snug">{booking.service.split(', ').map((s, i) => <span key={i} className="block mt-1">• {s}</span>)}</p>
               </div>

               <div className="grid grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                 <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                   <p className="font-medium text-slate-800">{booking.date}</p>
                 </div>
                 <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Time Slot</p>
                   <p className="font-medium text-slate-800">{booking.time || 'Not specified'}</p>
                 </div>
               </div>

               <div>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Patient Information</p>
                 <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-lg cursor-default">{booking.patientName[0].toUpperCase()}</div>
                    <div>
                      <p className="font-bold text-slate-900">{booking.patientName}</p>
                      <p className="text-sm text-slate-500">Matched Profile Blood Group: <span className="font-medium text-red-500">{profile.name === booking.patientName ? profile.bloodGroup : 'Unknown'}</span></p>
                    </div>
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Collection Address</p>
                 <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm font-medium text-slate-700">
                   📍 {booking.address}
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* Right Column: Workflow & Actions */}
        <div className="w-full md:w-96 space-y-6 flex-shrink-0">
          
          {/* Progress Tracker */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Workflow Progress</h2>
            <div className="space-y-6 relative">
               <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-slate-100"></div>
               {steps.map((step, idx) => {
                 const isCompleted = currentStepIndex >= idx;
                 const isCurrent = currentStepIndex === idx;
                 return (
                   <div key={idx} className="flex gap-4 relative z-10">
                     <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border-2 ${isCompleted ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                        {isCompleted && <span className="text-[10px] font-bold">✓</span>}
                     </div>
                     <div>
                       <p className={`text-sm font-bold ${isCurrent ? 'text-teal-700' : isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>{step}</p>
                       {isCurrent && idx < steps.length - 1 && (
                         <button onClick={() => updateBookingStatus(id, steps[idx+1] as BookingStatus)} className="mt-2 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-lg hover:bg-teal-100 transition-colors shadow-sm">
                           Mark as {steps[idx+1]}
                         </button>
                       )}
                     </div>
                   </div>
                 )
               })}
            </div>
          </div>

          {/* Report Uploader */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg text-white relative overflow-hidden">
             <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
                <span className="text-9xl">📄</span>
             </div>
             <h2 className="text-lg font-bold mb-2 relative z-10">Final Report</h2>
             <p className="text-sm text-slate-300 mb-6 relative z-10">Uploading a report will automatically mark this order as Completed and notify the patient.</p>
             
             <div className="relative z-10">
               {booking.reportName ? (
                 <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-xl p-4">
                    <p className="text-xs text-green-400 font-bold mb-1 uppercase tracking-wider">Report Attached</p>
                    <p className="text-sm font-medium truncate" title={booking.reportName}>📄 {booking.reportName}</p>
                    <a href={booking.reportUrl} download={booking.reportName} className="mt-4 block w-full text-center text-sm font-semibold bg-white text-slate-900 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">Download Copy</a>
                 </div>
               ) : currentStepIndex >= 1 ? (
                 <label className={`block w-full border-2 border-dashed ${uploading ? 'border-teal-400 bg-teal-900/20' : 'border-slate-500 hover:border-slate-400 hover:bg-slate-800/50'} rounded-xl p-6 text-center cursor-pointer transition-colors relative`}>
                    <input type="file" className="sr-only" onChange={handleUploadReport} accept=".pdf,.png,.jpg" disabled={uploading} />
                    {uploading ? (
                      <div>
                         <div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                         <span className="text-sm font-semibold text-teal-300">Encrypting & Uploading...</span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-2xl block mb-2">📤</span>
                        <span className="text-sm font-semibold text-slate-300 block">Select PDF Report</span>
                        <span className="text-xs text-slate-500 mt-1 block">Max 10MB</span>
                      </div>
                    )}
                 </label>
               ) : (
                 <div className="bg-slate-800/50 border border-slate-700 border-dashed rounded-xl p-6 text-center">
                    <span className="text-xl opacity-50 block mb-2">⏳</span>
                    <span className="text-sm font-medium text-slate-400 block">Report upload disabled until Sample is Collected.</span>
                 </div>
               )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

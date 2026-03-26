'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import Link from 'next/link';

export default function BookSlot() {
  const router = useRouter();
  const { addBooking, isLoggedIn, catalog, profile, addresses } = useUser();
  const [services, setServices] = useState<string[]>(['Complete Blood Count (CBC)']);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('Morning (8:00 AM - 11:00 AM)');
  const [searchQuery, setSearchQuery] = useState('');

  const primaryAddress = addresses && addresses.length > 0 ? (addresses.find(a => a.isPrimary) || addresses[0]) : null;
  const [patientName, setPatientName] = useState(profile?.name || '');
  const [address, setAddress] = useState(primaryAddress ? `${primaryAddress.street}, ${primaryAddress.city}` : '');

  const handleToggleService = (testName: string) => {
    setServices(prev => 
      prev.includes(testName)
        ? prev.filter(s => s !== testName)
        : [...prev, testName]
    );
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (services.length === 0) {
      alert("Please select at least one test to book.");
      return;
    }
    if (!isLoggedIn) {
      alert("Please login to book a test.");
      router.push('/login');
      return;
    }
    if (!address.trim() && address !== 'New Address') {
      alert("Please provide a collection address.");
      return;
    }
    if (!patientName.trim()) {
       alert("Please provide the patient's name.");
       return;
    }
    
    addBooking({ service: services.join(', '), date, time, patientName, address });
    alert("Test Booking confirmed!");
    router.push('/userdashboard/bookings');
  };

  const filteredCategories = catalog.map(cat => ({
    ...cat,
    tests: cat.tests.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.desc.toLowerCase().includes(searchQuery.toLowerCase()))
  })).filter(cat => cat.tests.length > 0);

  return (
    <div className="bg-gray-50 py-16 sm:py-24 flex-grow">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
           <div className="bg-teal-600 px-8 py-10 text-center text-white">
             <h2 className="text-3xl font-bold mb-4">Book a Lab Test</h2>
             <p className="text-teal-100 max-w-2xl mx-auto">Select from our comprehensive digital catalog of lab tests, choose a convenient slot, and our expert technician will handle the rest.</p>
           </div>
           
           <div className="p-6 sm:p-10">
             <form className="space-y-10" onSubmit={handleBooking}>
               
               <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 pb-3 mb-4 gap-4">
                    <h3 className="text-xl font-semibold text-gray-900">1. Select a Test</h3>
                    <div className="relative w-full sm:w-64">
                       <input 
                         type="text" 
                         placeholder="Search tests..." 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm px-3 py-2 border"
                       />
                       <span className="absolute right-3 top-2 text-gray-400">🔍</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 max-h-[450px] overflow-y-auto space-y-8 shadow-inner">
                    {filteredCategories.length === 0 && (
                       <p className="text-center text-gray-500 italic py-8">No tests found matching your search.</p>
                    )}
                    {filteredCategories.map((category, catIdx) => (
                      <div key={catIdx}>
                        <h4 className="text-md font-extrabold text-teal-800 mb-3 sticky top-0 bg-gray-50/90 backdrop-blur-sm py-2 z-10 border-b border-teal-100">{category.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {category.tests.map((test, i) => {
                            const isSelected = services.includes(test.name);
                            return (
                            <label key={i} className={`relative flex flex-row items-start cursor-pointer rounded-lg border p-4 shadow-sm focus:outline-none transition-colors ${isSelected ? 'border-teal-500 bg-teal-50 ring-1 ring-teal-500' : 'border-gray-200 bg-white hover:border-teal-300 hover:bg-teal-50/50'}`}>
                              <div className="flex h-6 items-center flex-shrink-0">
                                <input type="checkbox" name="service" value={test.name} checked={isSelected} onChange={() => handleToggleService(test.name)} className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-600 bg-white cursor-pointer" />
                              </div>
                              <div className="ml-3 flex flex-col">
                                <span className={`block text-sm font-bold ${isSelected ? 'text-teal-900' : 'text-gray-900'}`}>{test.name}</span>
                                <span className="block text-xs text-gray-500 mt-1 pr-2">{test.desc}</span>
                              </div>
                            </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
               </div>

               <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-3">2. Additional Details & Preferences</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Patient Full Name</label>
                      <input type="text" required value={patientName} onChange={(e) => setPatientName(e.target.value)} className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border bg-slate-50" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Collection Address</label>
                      {addresses && addresses.length > 0 ? (
                        <select required value={address} onChange={(e) => setAddress(e.target.value)} className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border bg-slate-50">
                          {addresses.map(a => (
                            <option key={a.id} value={`${a.street}, ${a.city}`}>{a.type} - {a.street}, {a.city}</option>
                          ))}
                          <option value="New Address">Type a new address...</option>
                        </select>
                      ) : (
                        <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter full address" className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border bg-slate-50" />
                      )}
                      {address === 'New Address' && (
                         <input type="text" required autoFocus onChange={(e) => setAddress(e.target.value)} placeholder="Enter specific flat/street & pin..." className="mt-2 block w-full rounded-md border-teal-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border bg-white ring-1 ring-teal-500" />
                      )}
                      {addresses.length === 0 && <p className="text-xs text-gray-500 mt-1.5"><Link href="/userdashboard/addresses" className="text-teal-600 underline">Add saved addresses</Link> in your dashboard for faster booking.</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Slot Date</label>
                      <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Time Slot</label>
                      <select value={time} onChange={(e) => setTime(e.target.value)} className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-teal-600 focus:border-teal-600 sm:text-sm py-2.5 px-3 border bg-white">
                        <option>Morning (8:00 AM - 11:00 AM)</option>
                        <option>Mid-Day (11:00 AM - 2:00 PM)</option>
                        <option>Afternoon (2:00 PM - 5:00 PM)</option>
                        <option>Evening (5:00 PM - 8:00 PM)</option>
                      </select>
                    </div>
                  </div>
               </div>
               
               <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                 <div className="text-sm text-gray-600 text-center sm:text-left flex-1">
                    <span className="font-semibold text-gray-900 block sm:inline">Selected Tests ({services.length}): </span> 
                    <div className="mt-2 sm:mt-1 flex flex-wrap gap-2 justify-center sm:justify-start">
                      {services.length === 0 ? <span className="italic text-gray-400">None</span> : services.map((s, idx) => (
                        <span key={idx} className="text-teal-700 font-bold bg-teal-50 px-2 py-1 rounded inline-block border border-teal-100 text-xs">{s}</span>
                      ))}
                    </div>
                 </div>
                 <button type="submit" disabled={services.length === 0} className="w-full sm:w-auto flex justify-center items-center rounded-lg bg-teal-600 px-10 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-teal-700 hover:-translate-y-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0">
                   Confirm & Book Slot
                 </button>
               </div>
             </form>
           </div>
        </div>
      </div>
    </div>
  );
}

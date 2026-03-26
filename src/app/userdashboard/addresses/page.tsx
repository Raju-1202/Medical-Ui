'use client';

import { useState } from 'react';
import { useUser } from '@/context/UserContext';
import Link from 'next/link';

export default function AddressesLocation() {
  const { addresses, addAddress, deleteAddress } = useUser();
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState('Home');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [isPrimary, setIsPrimary] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ type, street, city, isPrimary });
    setShowForm(false);
    setStreet('');
    setCity('');
    setIsPrimary(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-bold text-gray-900">Addresses & Location</h1>
         <button onClick={() => setShowForm(!showForm)} className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors">
           {showForm ? 'Cancel' : 'Add New Address'}
         </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form className="space-y-4 max-w-xl" onSubmit={handleAdd}>
             <div>
               <label className="block text-sm font-medium text-gray-700">Type</label>
               <input required value={type} onChange={e => setType(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 ring-1 ring-inset ring-gray-300" placeholder="e.g. Home, Office" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700">Street</label>
               <input required value={street} onChange={e => setStreet(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 ring-1 ring-inset ring-gray-300" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700">City & ZIP</label>
               <input required value={city} onChange={e => setCity(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 ring-1 ring-inset ring-gray-300" />
             </div>
             <div className="flex items-center">
               <input id="primary" type="checkbox" checked={isPrimary} onChange={e => setIsPrimary(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-600" />
               <label htmlFor="primary" className="ml-2 block text-sm text-gray-900">Set as Primary</label>
             </div>
             <button type="submit" className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700">Save Address</button>
          </form>
        </div>
      )}

      {/* Saved Addresses */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Saved Addresses</h2>
        {addresses.length === 0 ? <p className="text-gray-500 italic">No saved addresses.</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {addresses.map(addr => (
            <div key={addr.id} className={`bg-white rounded-xl shadow-sm border p-6 relative ${addr.isPrimary ? 'border-teal-500 ring-1 ring-teal-500' : 'border-gray-200 hover:border-teal-200'} transition-colors`}>
              {addr.isPrimary && (
                <div className="absolute top-4 right-4 text-teal-600">
                  <span className="text-sm font-semibold bg-teal-50 px-2 py-1 rounded border border-teal-100">Primary</span>
                </div>
              )}
              <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                <span>📍</span> {addr.type}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                {addr.street}<br />
                {addr.city}
              </p>
              <div className="mt-4 flex gap-4 text-sm text-teal-600">
                <button onClick={() => deleteAddress(addr.id)} className="text-gray-400 hover:text-red-500 font-medium transition-colors">Delete</button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      {/* Live Tracking */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Live Tracking</h2>
        {addresses.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-4 mb-4 bg-teal-50 py-2 px-4 rounded-md border border-teal-100">
             <div className="h-3 w-3 rounded-full bg-teal-500 animate-ping absolute"></div>
             <div className="h-3 w-3 rounded-full bg-teal-500 relative"></div>
             <p className="text-sm font-semibold text-teal-900">Technician is en route to {addresses.find(a => a.isPrimary)?.type || addresses[0].type}</p>
             <p className="text-sm text-teal-700 ml-auto font-medium">ETA: 15 mins</p>
          </div>
          <div className="w-full h-64 bg-slate-100 rounded-lg flex items-center justify-center border border-gray-200 overflow-hidden relative">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat"></div>
            <div className="relative z-10 flex flex-col items-center animate-bounce">
              <span className="text-5xl drop-shadow-lg text-teal-600">📍</span>
            </div>
          </div>
        </div>
        ) : (
          <p className="text-gray-500 italic">Add an address to see tracking information.</p>
        )}
      </div>
    </div>
  );
}

'use client';

import { useUser } from '@/context/UserContext';
import { useState } from 'react';

export default function SettingsProfile() {
  const { profile, updateProfile } = useUser();
  const [editing, setEditing] = useState<string | null>(null);
  const [tempVal, setTempVal] = useState('');

  const handleEdit = (field: string, currentVal: string) => {
    setEditing(field);
    setTempVal(currentVal);
  };

  const handleSave = (fieldKey: keyof typeof profile) => {
    let val: string | string[] = tempVal;
    if (fieldKey === 'allergies') {
       val = tempVal.split(',').map(s => s.trim()).filter(Boolean);
    }
    updateProfile({ [fieldKey]: val });
    setEditing(null);
  };

  const renderField = (label: string, fieldKey: keyof typeof profile, displayValue: React.ReactNode, rawValue: string) => (
    <div className="pt-6 sm:flex items-center">
      <dt className="font-medium text-gray-900 sm:w-64 sm:flex-none sm:pr-6">{label}</dt>
      <dd className="mt-1 flex justify-between gap-x-6 sm:mt-0 sm:flex-auto items-center min-h-[40px]">
        {editing === fieldKey ? (
          <div className="flex gap-2 items-center w-full">
            <input 
              value={tempVal} 
              onChange={e => setTempVal(e.target.value)} 
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-1.5 ring-1 ring-inset ring-gray-300"
            />
            <button onClick={() => handleSave(fieldKey)} className="text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 px-3 py-1.5 rounded-md transition-colors">Save</button>
            <button onClick={() => setEditing(null)} className="text-sm font-medium text-gray-500 hover:text-gray-700">Cancel</button>
          </div>
        ) : (
          <>
            <div className="text-gray-900">{displayValue}</div>
            <button type="button" onClick={() => handleEdit(fieldKey, rawValue)} className="font-semibold text-teal-600 hover:text-teal-700 transition-colors">Update</button>
          </>
        )}
      </dd>
    </div>
  );

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-gray-900">Settings & Profile</h1>

      {/* Health Profile */}
      <div>
        <h2 className="text-lg font-semibold leading-7 text-gray-900">Health Profile</h2>
        <p className="mt-1 text-sm leading-6 text-gray-500 border-b border-gray-200 pb-4">
          This information will be shared with your healthcare providers.
        </p>

        <dl className="mt-6 space-y-6 divide-y divide-gray-100">
          {renderField('Full name', 'name', <span className="font-semibold bg-gray-50 px-3 py-1 rounded border border-gray-100">{profile.name}</span>, profile.name)}
          {renderField('Blood Group', 'bloodGroup', profile.bloodGroup, profile.bloodGroup)}
          {renderField('Known Allergies', 'allergies', (
              <div className="flex flex-wrap gap-2">
                {profile.allergies.map((allergy, i) => (
                  <span key={i} className="bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded text-sm font-medium">{allergy}</span>
                ))}
                {profile.allergies.length === 0 && <span className="text-gray-400 italic">None</span>}
              </div>
          ), profile.allergies.join(', '))}
          {renderField('Emergency Contact Name', 'emergencyContactName', <span className="font-medium">{profile.emergencyContactName}</span>, profile.emergencyContactName)}
          {renderField('Emergency Contact Phone', 'emergencyContactPhone', <span className="text-gray-500 text-sm bg-gray-50 px-2 py-0.5 rounded border border-gray-100">{profile.emergencyContactPhone}</span>, profile.emergencyContactPhone)}
        </dl>
      </div>

      {/* Notifications */}
      <div>
        <h2 className="text-lg font-semibold leading-7 text-gray-900">Notifications</h2>
        <p className="mt-1 text-sm leading-6 text-gray-500 border-b border-gray-200 pb-4">
          Manage how you receive alerts and updates.
        </p>

        <ul role="list" className="mt-6 space-y-6 divide-y divide-gray-100">
          {[
            { title: 'Test Reports Ready', desc: 'Get notified immediately when your test results are available.', active: true },
            { title: 'Appointment Reminders', desc: 'Receive an SMS reminder 24 hours before your booking.', active: true },
            { title: 'Marketing & Offers', desc: 'Receive occasional emails about new services and health tips.', active: false },
          ].map((notif, i) => (
            <li key={i} className="pt-4 flex items-center justify-between gap-x-6 w-full max-w-3xl hover:bg-gray-50 p-2 rounded-xl transition-colors">
              <div className="flex-1">
                <p className="text-sm font-bold leading-6 text-gray-900">{notif.title}</p>
                <p className="mt-1 text-sm text-gray-500">{notif.desc}</p>
              </div>
              <div className="flex h-6 items-center">
                <button type="button" className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 ${notif.active ? 'bg-teal-600 border-transparent' : 'bg-gray-200 border-gray-300'} transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2`} role="switch" aria-checked={notif.active}>
                  <span className="sr-only">Use setting</span>
                  <span className={`pointer-events-none inline-block h-5 w-5 ${notif.active ? 'translate-x-5' : 'translate-x-0'} transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out shadow-sm`}></span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

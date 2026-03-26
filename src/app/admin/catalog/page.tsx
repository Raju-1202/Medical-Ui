'use client';

import { useUser } from '@/context/UserContext';
import { useState } from 'react';

export default function MasterCatalog() {
  const { catalog, setCatalog } = useUser();
  const [newCatName, setNewCatName] = useState('');
  const [showAddCat, setShowAddCat] = useState(false);

  // Modal States
  const [modalState, setModalState] = useState<{ type: 'none' | 'add' | 'delete', catIndex: number | null, testIndex: number | null }>({ type: 'none', catIndex: null, testIndex: null });
  const [newTestName, setNewTestName] = useState('');
  const [newTestDesc, setNewTestDesc] = useState('');

  // Category Logic
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCatName.trim()) {
      setCatalog([...catalog, { name: newCatName.trim(), tests: [] }]);
      setNewCatName('');
      setShowAddCat(false);
    }
  };

  // Add Test Logic
  const handleAddTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalState.catIndex === null) return;
    
    if (newTestName.trim()) {
      const newCat = [...catalog];
      newCat[modalState.catIndex].tests.push({ 
        name: newTestName.trim(), 
        desc: newTestDesc.trim() || 'Standard lab measurement.' 
      });
      setCatalog(newCat);
      closeModal();
    }
  };

  // Delete Test Logic
  const executeDeleteTest = () => {
    if (modalState.catIndex !== null && modalState.testIndex !== null) {
      const newCat = [...catalog];
      newCat[modalState.catIndex].tests.splice(modalState.testIndex, 1);
      if (newCat[modalState.catIndex].tests.length === 0) {
         newCat.splice(modalState.catIndex, 1);
      }
      setCatalog(newCat);
      closeModal();
    }
  };

  const closeModal = () => {
    setModalState({ type: 'none', catIndex: null, testIndex: null });
    setNewTestName('');
    setNewTestDesc('');
  };

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto min-h-[80vh] pb-12 relative">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Master Catalog Setup</h1>
          <p className="text-sm text-slate-500 mt-1">Configure categories and tests. Changes instantly reflect on the User Booking Portal.</p>
        </div>
        <button onClick={() => setShowAddCat(!showAddCat)} className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md transition-colors">
           + New Category
        </button>
      </div>

      {showAddCat && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Create Test Category</h2>
          <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-4">
            <input 
              type="text" 
              required
              value={newCatName}
              onChange={e => setNewCatName(e.target.value)}
              placeholder="e.g. Genetic Screening..." 
              className="flex-1 rounded-lg border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 p-2.5 border"
            />
            <div className="flex gap-2">
              <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-2.5 rounded-lg transition-colors w-full sm:w-auto">Save</button>
              <button type="button" onClick={() => setShowAddCat(false)} className="text-slate-500 hover:text-slate-800 font-medium px-4 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-lg w-full sm:w-auto">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {catalog.map((category, catIdx) => (
          <div key={catIdx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group">
            <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center relative">
              <h3 className="font-bold text-slate-800 text-lg pr-8">{category.name}</h3>
              <span className="bg-white shadow-sm border border-slate-200 px-2.5 py-0.5 rounded-full text-xs font-black text-teal-600">
                {category.tests.length}
              </span>
            </div>
            
            <div className="flex-1 p-4 bg-white space-y-3">
              {category.tests.length === 0 && <p className="text-sm italic text-slate-400 text-center py-4">No tests configured.</p>}
              {category.tests.map((test, testIdx) => (
                <div key={testIdx} className="flex justify-between items-start group/item p-2 hover:bg-slate-50 rounded-lg -mx-2 transition-colors">
                  <div>
                    <h4 className="text-sm font-bold text-slate-700">{test.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{test.desc}</p>
                  </div>
                  <button onClick={() => setModalState({ type: 'delete', catIndex: catIdx, testIndex: testIdx })} className="text-slate-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-opacity p-1">
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-50 bg-white">
              <button onClick={() => setModalState({ type: 'add', catIndex: catIdx, testIndex: null })} className="w-full py-2 border-2 border-dashed border-slate-200 text-slate-500 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50 rounded-xl text-sm font-bold transition-colors">
                + Add Lab Test
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Popups / Modals */}
      {modalState.type !== 'none' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            
            {modalState.type === 'add' && (
              <form onSubmit={handleAddTestSubmit}>
                <div className="p-6 border-b border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900">Add New Lab Test</h3>
                  <p className="text-sm text-slate-500 mt-1">Configure a new test for the {catalog[modalState.catIndex!].name} category.</p>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Test Name *</label>
                    <input 
                      autoFocus
                      required
                      type="text" 
                      placeholder="e.g. Total Cholesterol"
                      value={newTestName}
                      onChange={e => setNewTestName(e.target.value)}
                      className="w-full rounded-lg border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 p-2.5 border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Description (Optional)</label>
                    <textarea 
                      placeholder="Standard lab measurement."
                      value={newTestDesc}
                      onChange={e => setNewTestDesc(e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border-slate-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 p-2.5 border"
                    />
                  </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">Cancel</button>
                  <button type="submit" className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm">Save Test</button>
                </div>
              </form>
            )}

            {modalState.type === 'delete' && (
               <div>
                <div className="p-6 text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl text-red-500">🗑️</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Remove Test</h3>
                  <p className="text-slate-600">Are you sure you want to remove <span className="font-bold text-slate-900">"{catalog[modalState.catIndex!].tests[modalState.testIndex!].name}"</span> from the catalog?<br/><br/>Users will no longer be able to book it.</p>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center gap-3">
                  <button type="button" onClick={closeModal} className="w-full px-5 py-2.5 text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                  <button type="button" onClick={executeDeleteTest} className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm">Yes, Remove</button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

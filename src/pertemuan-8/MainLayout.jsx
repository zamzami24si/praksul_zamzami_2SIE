import React from 'react';

export default function MainLayout({ children, onLogout, onBack }) {
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans w-full absolute top-0 left-0 z-50 text-left">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex fixed h-full z-20">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-2xl font-black">Sedap<span className="text-emerald-500">CRM</span></h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-md shadow-emerald-900/20">
            Dashboard
          </a>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
            Logout
          </button>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* HEADER */}
        <header className="bg-white h-20 border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <h2 className="text-xl font-black text-gray-800">Overview Dashboard</h2>
          
          <div className="flex items-center gap-4">
            {/* TOMBOL KEMBALI */}
            <button 
              onClick={onBack}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-lg transition-colors border border-gray-300"
            >
              Tutup Preview &rarr;
            </button>
          </div>
        </header>

        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
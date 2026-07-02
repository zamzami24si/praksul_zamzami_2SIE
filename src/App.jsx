import { useState } from 'react';
import LuasSegitiga from './pertemuan-3/LuasSegitiga';
import CrmSedap from './pertemuan-14/CrmSedap';
import Pertemuan8 from './pertemuan-8/Pertemuan8'; // Import file Pertemuan 8

function App() {
  const [activePage, setActivePage] = useState('portal');

  return (
    <div className="min-h-screen bg-gray-200 p-6 md:p-12 font-sans text-gray-900 flex flex-col">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header / Navbar */}
        <header className="flex justify-between items-center mb-12 bg-white p-4 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
              <span className="text-white font-extrabold text-2xl">P</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-black">
              Praksul<span className="text-blue-600">App</span>
            </h1>
          </div>
          
          {activePage !== 'portal' && (
            <button 
              onClick={() => setActivePage('portal')}
              className="px-6 py-3 rounded-xl bg-gray-800 shadow-md hover:bg-black text-white font-bold transition-all flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
              Kembali ke Menu
            </button>
          )}
        </header>

        {/* Halaman Portal */}
        {activePage === 'portal' && (
          <div className="animate-fade-in flex-grow">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-5">
              <span className="px-5 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-extrabold tracking-widest uppercase border border-blue-300">
                Tugas Praktikum Susulan
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mt-4">
                Pilih Modul Pembelajaran
              </h2>
              <p className="text-xl text-gray-700 font-medium">
                Jelajahi hasil implementasi materi React.js dan Tailwind CSS dalam berbagai studi kasus interaktif di bawah ini.
              </p>
            </div>
            
            {/* Grid Diubah jadi 3 Kolom */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Card Pertemuan 3 */}
              <div 
                onClick={() => setActivePage('pert3')}
                className="group relative bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-300 cursor-pointer hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-3 bg-blue-600"></div>
                <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-6 border border-blue-200">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h2 className="text-3xl font-black text-black mb-2">Pertemuan 3</h2>
                <h3 className="font-extrabold text-blue-700 mb-4 text-lg">React Form & Tailwind</h3>
                <p className="text-gray-800 font-medium text-base leading-relaxed flex-grow">
                  Implementasi Reusable Component, State form Luas Segitiga, dan Conditional Rendering.
                </p>
                <div className="mt-6 flex items-center text-blue-700 font-bold opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Buka Modul <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
              </div>

              {/* Card Pertemuan 8 (BARU) */}
              <div 
                onClick={() => setActivePage('pert8')}
                className="group relative bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-300 cursor-pointer hover:border-emerald-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-3 bg-emerald-600"></div>
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 border border-emerald-200">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                  </svg>
                </div>
                <h2 className="text-3xl font-black text-black mb-2">Pertemuan 8</h2>
                <h3 className="font-extrabold text-emerald-700 mb-4 text-lg">Breakdown & Theme</h3>
                <p className="text-gray-800 font-medium text-base leading-relaxed flex-grow">
                  Penerapan analisis desain (Color Palette, Typography, Component Anatomy) pada sistem.
                </p>
                <div className="mt-6 flex items-center text-emerald-700 font-bold opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Buka Modul <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
              </div>

              {/* Card Pertemuan 14 */}
              <div 
                onClick={() => setActivePage('pert14')}
                className="group relative bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-300 cursor-pointer hover:border-orange-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-3 bg-orange-600"></div>
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center mb-6 border border-orange-200">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h2 className="text-3xl font-black text-black mb-2">Pertemuan 14</h2>
                <h3 className="font-extrabold text-orange-700 mb-4 text-lg">Vibe Coding & CRM</h3>
                <p className="text-gray-800 font-medium text-base leading-relaxed flex-grow">
                  Simulasi aplikasi hasil PRD AI, sistem poin dan layout manajemen level keanggotaan CRM.
                </p>
                <div className="mt-6 flex items-center text-orange-700 font-bold opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Buka Modul <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Render Komponen Sesuai Pilihan */}
        <div className="w-full">
          {activePage === 'pert3' && <LuasSegitiga />}
          {activePage === 'pert8' && <Pertemuan8 />}
          {activePage === 'pert14' && <CrmSedap />}
        </div>
        
      </div>
    </div>
  );
}

export default App;
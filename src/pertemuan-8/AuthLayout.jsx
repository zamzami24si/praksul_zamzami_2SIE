import React from 'react';

export default function AuthLayout({ onLogin, onBack }) {
  return (
    <div className="min-h-screen w-full flex bg-[#2a2a2a] font-sans fixed top-0 left-0 z-50 overflow-hidden">
      
      {/* Tombol Kembali */}
      <button 
        onClick={onBack}
        className="absolute top-8 right-8 flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors z-50"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Kembali
      </button>

      {/* KIRI - Visual Geometric Shapes (Kuning & Biru) */}
      {/* Class 'hidden' saya hapus, tinggi dipaksa h-screen */}
      <div className="w-[35%] md:w-1/2 h-screen relative">
        {/* Bentuk Kuning Besar (Ditarik dari ujung atas ke bawah) */}
        <div className="absolute left-0 top-0 bottom-0 w-[90%] bg-[#fed201] rounded-r-[999px] flex items-center shadow-2xl">
          {/* Bentuk Biru Kecil di dalamnya (Otomatis ke-tengah karena flex) */}
          <div className="h-[50vh] w-[70%] bg-[#0213ff] rounded-r-[999px] shadow-lg"></div>
        </div>
      </div>

      {/* KANAN - Form Login */}
      <div className="w-[65%] md:w-1/2 flex items-center justify-center p-6 md:p-8 relative z-10">
        
        <div className="w-full max-w-md">
          <h1 className="text-4xl md:text-6xl font-light text-white mb-10 md:mb-12 tracking-wider">
            LOGIN
          </h1>

          <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6">
            <div>
              <input 
                type="text" 
                placeholder="Username" 
                className="w-full bg-transparent border border-gray-500 rounded-sm px-4 py-3 text-white placeholder-gray-500 focus:border-[#fed201] focus:ring-1 focus:ring-[#fed201] outline-none transition-all font-medium"
              />
            </div>
            
            <div>
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full bg-transparent border border-gray-500 rounded-sm px-4 py-3 text-white placeholder-gray-500 focus:border-[#fed201] focus:ring-1 focus:ring-[#fed201] outline-none transition-all font-medium"
              />
            </div>
            
            <div className="pt-4">
              <button 
                type="submit" 
                className="w-full bg-[#fed201] hover:bg-yellow-400 text-black font-extrabold py-3.5 rounded-sm transition-all tracking-widest text-sm"
              >
                LOGIN
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
}
import React, { useState } from 'react';
import AuthLayout from './AuthLayout';
import MainLayout from './MainLayout';

export default function Pertemuan8() {
  const [view, setView] = useState('default'); // 'default', 'auth', 'main'

  // Jika state view berubah, render layout yang sesuai (menutupi layar)
  if (view === 'auth') {
    return <AuthLayout onBack={() => setView('default')} onLogin={() => setView('main')} />;
  }

  if (view === 'main') {
    return (
      <MainLayout onBack={() => setView('default')} onLogout={() => setView('auth')}>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
          <h1 className="text-3xl font-black text-gray-900 mb-4">Ini adalah Area Konten Utama</h1>
          <p className="text-gray-600 font-medium">
            Bagian tengah ini (children) akan diisi dengan konten dinamis sesuai menu yang dipilih di sidebar.
            Layout ini telah mengimplementasikan hasil breakdown struktur desain Figma.
          </p>
        </div>
      </MainLayout>
    );
  }

  // Tampilan Default (Design System Showcase)
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 p-8 md:p-12 relative">
      
      <div className="border-b border-gray-200 pb-8 mb-8 text-center md:text-left">
        <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-4 inline-block">
          Pertemuan 8 - Quiz
        </span>
        <h2 className="text-4xl font-black text-gray-900 mb-3">Breakdown Desain & Theme</h2>
        <p className="text-gray-500 font-medium text-lg">
          Implementasi hasil analisis UI Design (Figma) ke dalam bentuk kode React & Tailwind CSS.
        </p>
      </div>

      {/* TOMBOL UNTUK DEMO LAYOUT */}
      <div className="mb-12 bg-gray-900 rounded-2xl p-8 text-center shadow-lg flex flex-col items-center border border-gray-800">
        <h3 className="text-xl font-bold text-white mb-2">Live Preview Layout</h3>
        <p className="text-gray-400 font-medium mb-6 text-sm">Klik tombol di bawah untuk melihat hasil implementasi AuthLayout dan MainLayout secara langsung.</p>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setView('auth')}
            className="bg-emerald-500 hover:bg-emerald-400 text-gray-900 font-black px-6 py-3 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all"
          >
            Demo Halaman Login
          </button>
          <button 
            onClick={() => setView('main')}
            className="bg-white hover:bg-gray-100 text-gray-900 font-black px-6 py-3 rounded-xl shadow-md transition-all"
          >
            Demo Dashboard
          </button>
        </div>
      </div>

      <div className="space-y-12">
        {/* 1. COLOR PALETTE */}
        <section>
          <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">1. Color Palette</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="w-full h-16 bg-emerald-600 rounded-xl mb-3 shadow-inner"></div>
              <p className="font-bold text-gray-900">Primary</p>
            </div>
            <div className="p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="w-full h-16 bg-slate-900 rounded-xl mb-3 shadow-inner"></div>
              <p className="font-bold text-gray-900">Secondary</p>
            </div>
            <div className="p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="w-full h-16 bg-gray-50 rounded-xl mb-3 border border-gray-200"></div>
              <p className="font-bold text-gray-900">Neutral</p>
            </div>
            <div className="p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="w-full h-16 bg-red-500 rounded-xl mb-3 shadow-inner"></div>
              <p className="font-bold text-gray-900">Semantic</p>
            </div>
          </div>
        </section>

        {/* 2. TYPOGRAPHY */}
        <section>
          <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">2. Typography Hierarchy</h3>
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
            <div className="flex items-end gap-4 border-b border-gray-200 pb-4">
              <span className="text-sm font-mono text-gray-400 w-20">H1</span>
              <h1 className="text-4xl font-black text-gray-900 leading-none">Heading 1</h1>
            </div>
            <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
              <span className="text-sm font-mono text-gray-400 w-20">Body</span>
              <p className="text-base font-medium text-gray-600">Teks utama untuk paragraf. (Medium)</p>
            </div>
          </div>
        </section>
      </div>

    </div>
  );
}
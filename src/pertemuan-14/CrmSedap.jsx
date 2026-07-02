import { useState } from 'react';

export default function CrmSedap() {
  const [points, setPoints] = useState(0);
  const [activeTab, setActiveTab] = useState('dashboard'); // State untuk Menu Sidebar

  // Logika bisnis hasil dari PRD AI
  const getMembership = (pts) => {
    if (pts >= 1000) return { level: 'Platinum', discount: 15, color: 'text-gray-900', bg: 'bg-gradient-to-r from-gray-300 to-gray-400' };
    if (pts >= 500) return { level: 'Gold', discount: 10, color: 'text-yellow-900', bg: 'bg-gradient-to-r from-yellow-300 to-yellow-500' };
    if (pts >= 100) return { level: 'Silver', discount: 5, color: 'text-gray-800', bg: 'bg-gradient-to-r from-gray-200 to-gray-300' };
    return { level: 'Bronze', discount: 0, color: 'text-orange-900', bg: 'bg-gradient-to-r from-orange-200 to-orange-400' };
  };

  const { level, discount, color, bg } = getMembership(points);

  const handleBuy = (ptsEarned) => {
    setPoints(points + ptsEarned);
    alert(`Pembelian Berhasil! Kamu mendapatkan +${ptsEarned} Poin.`);
  };

  return (
    // PEMBAGIAN LAYOUT: Menggunakan Flexbox untuk Sidebar & Konten Utama
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-200 flex flex-col md:flex-row min-h-[500px]">
      
      {/* 1. BAGIAN LAYOUT: SIDEBAR & MENU */}
      <aside className="w-full md:w-64 bg-gray-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-black text-orange-500 mb-8 border-b border-gray-700 pb-4">
          Sedap<span className="text-white">CRM</span>
        </h2>
        
        {/* Menu Navigasi */}
        <nav className="flex flex-col gap-3 flex-grow">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`text-left px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-gray-800 text-gray-400'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`text-left px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'products' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-gray-800 text-gray-400'}`}
          >
            Katalog Produk
          </button>
        </nav>

        {/* Info Mini di Sidebar */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-xs text-gray-400 mb-2 font-bold uppercase tracking-wider">Status Member:</p>
          <div className={`font-extrabold px-4 py-2 rounded-lg text-center shadow-inner ${bg} ${color}`}>
            {level}
          </div>
        </div>
      </aside>

      {/* 2. BAGIAN LAYOUT: MAIN CONTENT (KONTEN UTAMA) */}
      <main className="flex-1 p-6 md:p-10 bg-slate-50">
        <h2 className="text-3xl font-black text-black mb-6">Pertemuan 14: Vibe Coding & CRM</h2>
        
        {/* Keterangan Tekstual untuk Dosen (Penjelasan Layout) */}
        <div className="mb-10 text-sm text-gray-800 bg-orange-100 p-6 rounded-2xl border-l-8 border-orange-500 shadow-sm">
          <p className="font-black text-lg mb-3 text-orange-900">Penjelasan Penerapan Materi:</p>
          <ul className="list-disc pl-5 space-y-2 font-medium">
            <li><strong>Layout & Menu:</strong> Menggunakan struktur <em>Sidebar Navigation</em> di sebelah kiri dan <em>Main Content</em> di kanan menggunakan Flexbox.</li>
            <li><strong>State & Komponen:</strong> Menggunakan state <code>activeTab</code> untuk mengganti komponen yang tampil tanpa perlu berpindah halaman (SPA).</li>
            <li><strong>Vibe Coding:</strong> Menerapkan aturan bisnis PRD (Bronze, Silver, Gold, Platinum) secara dinamis.</li>
          </ul>
        </div>

        {/* KONDISI TAMPILAN BERDASARKAN MENU YANG DIPILIH */}
        
        {/* Tampilan Menu: Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-black text-gray-800 mb-4">Ringkasan Akun</h3>
            <div className={`${bg} p-8 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 border border-gray-300`}>
              <div>
                <p className="text-gray-800 font-bold mb-1 opacity-80">Total Poin Terkumpul</p>
                <p className={`text-6xl font-black ${color} drop-shadow-sm`}>{points} <span className="text-2xl font-bold">pts</span></p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center min-w-[150px] shadow-sm">
                <p className="text-sm font-extrabold text-gray-500 uppercase tracking-wide">Diskon Saat Ini</p>
                <p className="text-5xl font-black text-green-600 mt-1">{discount}%</p>
              </div>
            </div>
          </div>
        )}

        {/* Tampilan Menu: Katalog Produk */}
        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-black text-gray-800 mb-4">Katalog Produk</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Produk 1 */}
              <div className="bg-white border-2 border-gray-200 p-6 rounded-3xl text-center hover:border-orange-500 transition-colors shadow-sm">
                <h4 className="font-black text-xl text-gray-900">Nasi Goreng Spesial</h4>
                <p className="text-gray-500 font-bold mt-1 mb-4">Rp 30.000</p>
                <div className="inline-block text-sm font-extrabold text-orange-700 bg-orange-100 px-4 py-1.5 rounded-full mb-6">
                  +30 Poin
                </div>
                <button 
                  onClick={() => handleBuy(30)} 
                  className="bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-xl w-full font-bold shadow-md transition-transform active:scale-95"
                >
                  Beli Sekarang
                </button>
              </div>
              
              {/* Produk 2 */}
              <div className="bg-white border-2 border-gray-200 p-6 rounded-3xl text-center hover:border-orange-500 transition-colors shadow-sm">
                <h4 className="font-black text-xl text-gray-900">Paket Catering Sedap</h4>
                <p className="text-gray-500 font-bold mt-1 mb-4">Rp 500.000</p>
                <div className="inline-block text-sm font-extrabold text-orange-700 bg-orange-100 px-4 py-1.5 rounded-full mb-6">
                  +500 Poin
                </div>
                <button 
                  onClick={() => handleBuy(500)} 
                  className="bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-xl w-full font-bold shadow-md transition-transform active:scale-95"
                >
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
import { useState } from 'react';

// 1. REUSABLE COMPONENT
// Komponen InputField ini bisa dipakai berulang kali untuk Alas dan Tinggi
const InputField = ({ label, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2">{label}</label>
    <input
      type="number"
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:border-blue-500"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  </div>
);

export default function LuasSegitiga() {
  // 2. REACT FORM DENGAN STATE
  const [alas, setAlas] = useState('');
  const [tinggi, setTinggi] = useState('');
  const [hasil, setHasil] = useState(null);

  const hitungLuas = (e) => {
    e.preventDefault();
    if (alas && tinggi) {
      setHasil(0.5 * parseFloat(alas) * parseFloat(tinggi));
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Pertemuan 3: Luas Segitiga</h2>
      
      {/* Keterangan Tekstual untuk Dosen */}
      <div className="text-sm text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-200">
        <p className="font-bold mb-2">Penjelasan Penerapan Materi:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>TailwindCSS:</strong> Styling menggunakan class utility seperti <code className="bg-gray-200 px-1 rounded">p-6, max-w-lg, bg-white, rounded-xl</code>.</li>
          <li><strong>Reusable Component:</strong> Form input dibuat terpisah (<code>&lt;InputField /&gt;</code>) dan dipanggil dua kali.</li>
          <li><strong>React Form dg State:</strong> Menggunakan <code>useState</code> untuk alas, tinggi, dan hasil.</li>
          <li><strong>Conditional Rendering:</strong> Pesan "Silahkan isi alas & tinggi" akan hilang dan diganti Tabel ketika ada hasil.</li>
        </ul>
      </div>

      <form onSubmit={hitungLuas} className="bg-gray-50 p-4 rounded-lg border">
        <InputField label="Alas Segitiga" value={alas} onChange={(e) => setAlas(e.target.value)} placeholder="Masukkan angka alas" />
        <InputField label="Tinggi Segitiga" value={tinggi} onChange={(e) => setTinggi(e.target.value)} placeholder="Masukkan angka tinggi" />
        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Hitung Luas
        </button>
      </form>

      {/* 3. CONDITIONAL RENDERING */}
      <div className="mt-4">
        {hasil === null ? (
          <div className="bg-yellow-100 text-yellow-800 p-3 rounded text-center font-medium">
            Silahkan isi alas & tinggi dan klik tombol Hitung.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 border-b">Alas</th>
                  <th className="py-2 px-4 border-b">Tinggi</th>
                  <th className="py-2 px-4 border-b">Luas</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td className="py-2 px-4 border-b">{alas}</td>
                  <td className="py-2 px-4 border-b">{tinggi}</td>
                  <td className="py-2 px-4 border-b font-bold text-green-600 bg-green-50">{hasil}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
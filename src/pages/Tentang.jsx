// src/pages/Tentang.jsx
import React from "react";
import { FiUpload, FiSearch, FiFileText, FiCheckCircle } from "react-icons/fi";

export default function Tentang() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 animate-fade-in">
      
      {/* ================= 1. HEADER UTAMA ================= */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 border border-green-100 rounded-full text-[10px] font-black uppercase tracking-wider text-green-700">
          🏛️ Profil Repositori Resmi
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">
          Tentang Digital Library FTI
        </h1>
        <div className="w-12 h-0.5 bg-gradient-to-r from-green-600 to-emerald-400 mx-auto rounded-full"></div>
      </div>

      {/* ================= 2. DESKRIPSI PENGANTAR (PROFIL KAMPUS) ================= */}
      <div className="bg-white border border-gray-100 shadow-xs rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
        {/* Dekorasi Latar Belakang Samar */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-100/50 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10"></div>
        
        <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto relative z-10">
          <span className="font-bold text-gray-700">Digital Library FTI</span> merupakan infrastruktur platform sistem repositori digital terintegrasi yang dirancang khusus bagi sivitas akademika Fakultas Teknologi Informasi di{" "}
          <span className="font-bold text-green-700">Universitas Sebelas April Sumedang</span>. 
          Sistem ini hadir sebagai pusat digitalisasi arsip guna mempermudah sirkulasi data karya ilmiah secara aman dan transparan.
        </p>
      </div>

      {/* ================= 3. LAYANAN & FITUR UTAMA GRID ================= */}
      <div className="space-y-4">
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">
          Infrastruktur Layanan Sistem
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Fitur 1 */}
          <div className="flex items-start gap-4 bg-white border border-gray-100/80 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-gray-200/60 transition-all duration-300 group">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 border border-green-100/50 rounded-xl text-green-600 text-xl shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
              <FiUpload />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-gray-800 text-sm group-hover:text-green-700 transition-colors">
                Unggah Mandiri Laporan
              </h3>
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Memfasilitasi mahasiswa tingkat akhir untuk menyerahkan draf laporan KP maupun berkas Skripsi lengkap dengan input entri struktur data bibliografi.
              </p>
            </div>
          </div>

          {/* Fitur 2 */}
          <div className="flex items-start gap-4 bg-white border border-gray-100/80 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-gray-200/60 transition-all duration-300 group">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 border border-green-100/50 rounded-xl text-green-600 text-xl shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
              <FiSearch />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-gray-800 text-sm group-hover:text-green-700 transition-colors">
                Pencarian Katalog Cerdas
              </h3>
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Pencarian draf dokumen cepat berbasis kata kunci judul, rumpun Program Studi, penapisan tahun kelulusan, ataupun nama dosen pembimbing terkait.
              </p>
            </div>
          </div>

          {/* Fitur 3 */}
          <div className="flex items-start gap-4 bg-white border border-gray-100/80 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-gray-200/60 transition-all duration-300 group">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 border border-green-100/50 rounded-xl text-green-600 text-xl shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
              <FiFileText />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-gray-800 text-sm group-hover:text-green-700 transition-colors">
                Pratinjau & Unduh Instan
              </h3>
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Membaca lembar naskah abstrak dan lampiran berkas via komponen PDF Preview bawaan secara langsung dari peramban tanpa harus mengunduh file penuh.
              </p>
            </div>
          </div>

          {/* Fitur 4 */}
          <div className="flex items-start gap-4 bg-white border border-gray-100/80 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-gray-200/60 transition-all duration-300 group">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 border border-green-100/50 rounded-xl text-green-600 text-xl shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
              <FiCheckCircle />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-gray-800 text-sm group-hover:text-green-700 transition-colors">
                Validasi Bebas Pustaka
              </h3>
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Konsol manajemen terpusat bagi jajaran staf admin tata usaha dan perpustakaan dalam memvalidasi berkas kelulusan guna keperluan verifikasi kelulusan Yudisium.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ================= 4. PENUTUP SECTION ================= */}
      <div className="pt-6 border-t border-gray-100 text-center">
        <p className="text-xs font-bold text-gray-400 max-w-md mx-auto leading-relaxed">
          Dengan optimalisasi sistem ini, diharapkan efisiensi tata kelola pengarsipan karya ilmiah di lingkungan internal Fakultas Teknologi Informasi dapat terdokumentasi dengan rapi dan aman.
        </p>
      </div>

    </div>
  );
}
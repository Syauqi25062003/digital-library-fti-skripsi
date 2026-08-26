// src/pages/Welcome.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BgFTI from "../assets/bg_fti.jpg";

export default function Welcome() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleJelajahi = () => {
    navigate("/beranda");
  };

  return (
    <div className="w-full min-h-screen bg-gray-50/60">
      
      {/* ================= 1. HERO SECTION PREMIUM ================= */}
      <div className="relative w-full h-[75vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        
        {/* Background Image dengan Overlay Gradasi Ganda */}
        <img
          src={BgFTI}
          alt="Library Background"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-green-950/65 to-gray-900/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/40 via-transparent to-transparent"></div>

        {/* Konten Hero */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 space-y-6">

          {/* Judul Dinamis */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-sm">
            {user?.role?.startsWith("admin") ? (
              <>
                Selamat Datang Kembali, <br />
                <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                  Dashboard Admin FTI
                </span>
              </>
            ) : (
              <>
                Digital Library <br />
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-emerald-300 bg-clip-text text-transparent">
                  Repositori Ilmiah FTI
                </span>
              </>
            )}
          </h1>

          {/* Deskripsi Singkat */}
          <p className="text-xs sm:text-sm md:text-base text-gray-100/90 font-medium max-w-xl mx-auto leading-relaxed drop-shadow-2xs">
            Pusat akses terbuka arsip digital, laporan Kerja Praktik (KP), dan Tugas Akhir mahasiswa Fakultas Teknologi Informasi yang tervalidasi.
          </p>

          {/* Tombol Call-to-Action */}
          <div className="pt-2">
            <button
              onClick={handleJelajahi}
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-900 font-bold text-xs md:text-sm uppercase tracking-wider py-3.5 px-8 rounded-xl hover:from-amber-300 hover:to-yellow-300 active:scale-95 transition-all shadow-lg hover:shadow-amber-500/20"
            >
              Jelajahi Koleksi Berkas
              <span className="transition-transform group-hover:translate-x-1"></span>
            </button>
          </div>
        </div>

        {/* Dekorasi lengkungan estetik di bagian bawah hero */}
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-gray-50/60 to-transparent pointer-events-none"></div>
      </div>

      {/* ================= 2. FEATURES SECTION (MENGAPA MEMILIH) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <div className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">
            Fasilitas Utama
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">
            Mengapa Memilih Digital Library FTI?
          </h2>
          <div className="w-10 h-0.5 bg-gradient-to-r from-emerald-600 to-amber-400 mx-auto rounded-full"></div>
        </div>

        {/* Grid Kartu Fitur */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Fitur 1 */}
          <div className="bg-white border border-gray-100/80 p-6 md:p-8 rounded-2xl shadow-xs shadow-gray-200/30 hover:shadow-md hover:border-gray-200/60 transition-all duration-300 flex flex-col items-center text-center group">
            <div className="w-14 h-14 bg-emerald-50/60 border border-emerald-100/40 text-2xl flex items-center justify-center rounded-xl shadow-2xs group-hover:-translate-y-1.5 transition-transform duration-300">
              <span>📁</span>
            </div>
            <h3 className="text-sm font-black text-gray-800 mt-5 mb-2 group-hover:text-emerald-700 transition-colors">
              Koleksi Valid Lengkap
            </h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              Menyediakan draf laporan akademik resmi, skripsi, dan proyek mandiri mahasiswa terverifikasi bebas pustaka.
            </p>
          </div>

          {/* Fitur 2 */}
          <div className="bg-white border border-gray-100/80 p-6 md:p-8 rounded-2xl shadow-xs shadow-gray-200/30 hover:shadow-md hover:border-gray-200/60 transition-all duration-300 flex flex-col items-center text-center group">
            <div className="w-14 h-14 bg-amber-50/60 border border-amber-100/40 text-2xl flex items-center justify-center rounded-xl shadow-2xs group-hover:-translate-y-1.5 transition-transform duration-300">
              <span>🔍</span>
            </div>
            <h3 className="text-sm font-black text-gray-800 mt-5 mb-2 group-hover:text-emerald-700 transition-colors">
              Pencarian Cerdas
            </h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              Sistem filter memudahkan pencarian berdasarkan Program Studi, tahun kelulusan, dan tipe berkas.
            </p>
          </div>

          {/* Fitur 3 */}
          <div className="bg-white border border-gray-100/80 p-6 md:p-8 rounded-2xl shadow-xs shadow-gray-200/30 hover:shadow-md hover:border-gray-200/60 transition-all duration-300 flex flex-col items-center text-center group">
            <div className="w-14 h-14 bg-blue-50/60 border border-blue-100/40 text-2xl flex items-center justify-center rounded-xl shadow-2xs group-hover:-translate-y-1.5 transition-transform duration-300">
              <span>⚡</span>
            </div>
            <h3 className="text-sm font-black text-gray-800 mt-5 mb-2 group-hover:text-emerald-700 transition-colors">
              Akses Cepat & Responsif
            </h3>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              Pratinjau lembar kerja PDF langsung dari peramban tanpa perlu mengunduh seluruh dokumen terlebih dahulu.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
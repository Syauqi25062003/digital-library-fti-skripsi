import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { STATUS } from "../../constants/status";
import { Link } from "react-router-dom";
import DashboardHeader from "../../components/DashboardHeader";
import { listMyDocuments } from "../../api/documents";

export default function DashboardMahasiswa() {
  const { currentUser } = useAuth();

  const [myFiles, setMyFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchMyDocs = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await listMyDocuments({ page: 1, limit: 1000 });
      setMyFiles(res?.documents || []);
    } catch (err) {
      setMyFiles([]);
      setMessage(
        err?.userMessage ||
          err?.response?.data?.message ||
          "Gagal memuat data ringkasan dokumen mahasiswa."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchMyDocs();
    }
  }, [currentUser]);

  const stats = useMemo(() => {
    const total = myFiles.length;
    const diterima = myFiles.filter((f) => f.status === STATUS.DITERIMA).length;
    const pending = myFiles.filter((f) => f.status === STATUS.PENDING).length;
    const ditolak = myFiles.filter((f) => f.status === STATUS.DITOLAK).length;

    return { total, diterima, pending, ditolak };
  }, [myFiles]);

  const latestFile = useMemo(() => {
    if (!myFiles.length) return null;

    const sorted = [...myFiles].sort((a, b) => {
      const ta = new Date(a.createdAt || a.tanggalUpload || 0).getTime();
      const tb = new Date(b.createdAt || b.tanggalUpload || 0).getTime();
      return tb - ta;
    });

    return sorted[0] || null;
  }, [myFiles]);

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[55vh] text-center px-4 animate-fade-in">
        <span className="text-5xl mb-4 animate-bounce">🔒</span>
        <h3 className="text-base font-bold text-gray-700">Akses Terbatasi</h3>
        <p className="text-gray-400 font-medium text-xs max-w-xs mx-auto mt-1 leading-relaxed">
          Silakan masuk ke akun Anda terlebih dahulu untuk melihat informasi metrik ringkasan mahasiswa.
        </p>
      </div>
    );
  }

  return (
    <div className="px-1 py-4 mx-auto max-w-7xl space-y-8 animate-fade-in">
      
      {/* 1. HEADER UTAMA DENGAN BACKGROUND BANNER HIJAU GRADASI */}
      {/* Kita bungkus DashboardHeader di sini dan paksa teks di dalamnya menjadi putih via pewarnaan teks parent */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
        <div className="relative z-10 [&_h1]:text-white [&_p]:text-green-100 [&_span]:text-green-200">
          <DashboardHeader title="Dashboard Portal Mahasiswa" user={currentUser} />
        </div>
      </div>

      {/* NOTIFIKASI ERROR JIKA ADA */}
      {message && (
        <div className="p-4 text-sm text-red-800 border border-red-200/80 rounded-2xl bg-red-50/80 backdrop-blur flex items-center gap-2.5 shadow-sm">
          <span className="text-lg"></span> {message}
        </div>
      )}

      {/* 2. STATISTIK GRID CARDS CRUNCHY */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Dokumen" value={loading ? "..." : stats.total} color="gray" />
        <StatCard title="Dokumen Pending" value={loading ? "..." : stats.pending} color="yellow" />
        <StatCard title="Dokumen Diterima" value={loading ? "..." : stats.diterima} color="green" />
        <StatCard title="Dokumen Ditolak" value={loading ? "..." : stats.ditolak} color="red"/>
      </div>

      {/* 3. CTA BANNER HIJAU GRADASI KEDUA (AJAKAN UPLOAD) */}
      <div className="relative p-6 md:p-8 text-white bg-gradient-to-br from-green-700 to-emerald-600 rounded-3xl border border-green-800 shadow-md overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 group">
        <div className="absolute top-0 right-0 w-56 h-56 bg-white/5 rounded-full blur-2xl -mr-12 -mt-12 pointer-events-none transition-transform duration-500 group-hover:scale-110"></div>
        
        <div className="relative z-10 space-y-1.5 flex-1">
          <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">Unggah Berkas Laporan Baru</h3>
          <p className="text-xs md:text-sm text-green-100 font-medium max-w-2xl leading-relaxed">
            Menyelesaikan Tugas Akhir, Skripsi, atau KP? Ajukan salinan digital PDF Anda ke dalam sistem validasi program studi sekarang juga.
          </p>
        </div>
        
        <Link
          to="/mahasiswa/upload"
          className="w-full sm:w-auto px-5 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/15 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          Mulai Pengunggahan
        </Link>
      </div>

      {/* 4. SEKSI KARTU AKTIVITAS TERAKHIR */}
      <div className="bg-white border border-gray-100 shadow-xs rounded-3xl p-5 md:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50 pb-4">
          <div>
            <h2 className="text-base font-bold text-gray-800 tracking-tight">
              Aktivitas Dokumen Terakhir
            </h2>
            <p className="text-xs text-gray-400 font-medium">Pelacakan berkas ilmiah yang paling baru Anda kirimkan</p>
          </div>
          
          <button
            type="button"
            onClick={fetchMyDocs}
            disabled={loading}
            className="w-full sm:w-auto px-5 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/15 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className={`inline-block ${loading ? "animate-spin" : ""}`}></span>
            {loading ? "Menyinkronkan..." : "Refresh"}
          </button>
        </div>

        {/* LOGIKA KONDISIONAL BERKAS TERAKHIR */}
        {!latestFile ? (
          <div className="py-14 text-center border border-dashed border-gray-200 rounded-2xl text-gray-400 bg-gray-50/30">
            <span className="text-4xl block mb-2"></span>
            <p className="text-sm font-bold text-gray-700">Belum Ada Dokumen Tersimpan</p>
            <p className="text-xs text-gray-400 mt-0.5">Seluruh berkas ajuan yang sukses dikirim akan tampil di sini.</p>
          </div>
        ) : (
          <div className="p-5 bg-gray-50/60 border border-gray-100 rounded-2xl flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center hover:bg-white hover:border-gray-200 hover:shadow-xs transition-all duration-200">
            <div className="space-y-2 min-w-0 flex-1">
              <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[9px] font-bold uppercase tracking-wider">
                {latestFile.tipe || "Naskah"}
              </span>
              <p className="font-bold text-gray-800 text-sm md:text-base line-clamp-2 md:line-clamp-1 pr-3">
                {latestFile.judul}
              </p>
              
              <div className="pt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                {latestFile.status === STATUS.DITERIMA ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-lg">
                    Diterima
                  </span>
                ) : latestFile.status === STATUS.DITOLAK ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200/60 rounded-lg">
                    Ditolak Admin
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/60 rounded-lg animate-pulse">
                    Sedang Direview
                  </span>
                )}
                
                {latestFile.tanggalUpload && (
                  <span className="text-xs text-gray-400 font-medium">
                    • Diunggah pada {latestFile.tanggalUpload}
                  </span>
                )}
              </div>
            </div>

            <Link
              to="/mahasiswa/status"
              className="w-full sm:w-auto text-center px-4 py-2.5 text-xs font-bold text-green-700 bg-green-100 hover:bg-green-100 border border-green-200/40 rounded-xl transition-all shadow-xs shrink-0"
            >
              Cek Riwayat Dokumen →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===================== RE-USABLE METRIC CARDS ===================== */
function StatCard({ title, value, color = "green", icon }) {
  const themes = {
    gray: { border: "border-gray-100", text: "text-gray-800", iconStyle: "bg-gray-100 text-gray-600" },
    green: { border: "border-emerald-100", text: "text-emerald-600", iconStyle: "bg-emerald-50 text-emerald-600" },
    yellow: { border: "border-amber-100", text: "text-amber-600", iconStyle: "bg-amber-50 text-amber-600" },
    red: { border: "border-rose-100", text: "text-rose-600", iconStyle: "bg-rose-50 text-rose-600" },
  };

  const selectedTheme = themes[color] || themes.green;

  return (
    <div className={`flex items-center gap-4 p-5 bg-white border ${selectedTheme.border} shadow-xs rounded-2xl transition-all duration-300 hover:shadow-sm hover:border-gray-200`}>
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 truncate">
          {title}
        </p>
        <p className={`text-2xl font-black tracking-tight ${selectedTheme.text}`}>
          {value}
        </p>
      </div>
    </div>
  );
}
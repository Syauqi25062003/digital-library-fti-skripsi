import { useEffect, useState } from "react";
import { listMyDocuments } from "../../api/documents";
import { STATUS } from "../../constants/status";

export default function Status() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  
  const fetchDocs = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await listMyDocuments();
      setDocs(res?.documents || []);
    } catch (err) {
      setMessage(
        err?.userMessage || 
        err?.response?.data?.message || 
        "Gagal memuat riwayat status unggahan berkas."
      );
      setDocs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const renderStatusBadge = (status) => {
    switch (status) {
      case STATUS.DITERIMA:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl">
            Diterima
          </span>
        );
      case STATUS.PENDING:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl animate-pulse">
            Sedang Direview
          </span>
        );
      case STATUS.DITOLAK:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl">
            Dokumen Ditolak
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-xl">
            {status}
          </span>
        );
    }
  };

  const handleDownload = (pdfUrl) => {
    if (!pdfUrl) return;
    window.open(pdfUrl, "_blank", "noreferrer");
  };

  return (
    <div className="px-1 py-4 mx-auto max-w-6xl space-y-8 animate-fade-in">
      
      {/* HEADER BANNER DENGAN BACKGROUND GRADASI HIJAU */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex items-center gap-5 flex-1">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Status Validasi Dokumen</h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium leading-relaxed">
              Pantau tahapan verifikasi dokumen bebas pustaka yang telah Anda ajukan.
            </p>
          </div>
        </div>

        {/* Tombol Refresh yang disesuaikan ke dalam Banner */}
        <button
          onClick={fetchDocs}
          disabled={loading}
          className="w-full sm:w-auto px-5 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/15 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span className={`inline-block ${loading ? "animate-spin" : ""}`}></span>
          {loading ? "Menyinkronkan..." : "Refresh"}
        </button>
      </div>

      {/* ERROR MESSAGE NOTIFICATION */}
      {message && (
        <div className="p-4 text-sm text-red-800 border border-red-200/80 rounded-2xl bg-red-50/80 backdrop-blur flex items-center gap-2.5 shadow-sm">
          <span className="text-lg"></span> {message}
        </div>
      )}

      {/* CONTAINER LIST DATA */}
      <div className="space-y-4">
        {loading ? (
          // SKELETON LOADING EFFECT
          <div className="space-y-3">
            {[1, 2].map((n) => (
              <div key={n} className="p-6 bg-white border border-gray-100 rounded-2xl space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 rounded-md w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded-md w-1/4"></div>
              </div>
            ))}
          </div>
        ) : docs.length === 0 ? (
          // TAMPILAN KOSONG
          <div className="p-16 text-center bg-white border border-dashed border-gray-200 rounded-3xl text-gray-400 shadow-xs">
            <h3 className="text-sm font-bold text-gray-700">Belum Ada Riwayat Ajuan</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1 leading-relaxed">
              Anda belum pernah mengirim berkas dokumen ke sistem.
            </p>
          </div>
        ) : (
          // LOOPING CARDS KELOLAAN DOKUMEN
          docs.map((d) => (
            <div
              key={d.id || d._id}
              className="bg-white border border-gray-100 rounded-3xl p-5 md:p-6 shadow-xs hover:shadow-md hover:border-gray-200 transition-all space-y-4 group"
            >
              {/* BAGIAN ATAS: ATRIBUT & LENCANA STATUS */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-gray-50 pb-4">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                      {d.tipe || "Dokumen"}
                    </span>
                    <span>•</span>
                    <span>Tahun {d.tahun || "-"}</span>
                  </div>
                  <h2 className="text-base font-bold text-gray-800 leading-snug group-hover:text-green-700 transition-colors">
                    {d.judul}
                  </h2>
                </div>
                
                <div className="shrink-0 self-start md:self-auto">
                  {renderStatusBadge(d.status)}
                </div>
              </div>

              {/* BAGIAN BAWAH: TINDAKAN AKSI ATAU FEEDBACK PENOLAKAN */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div className="flex-1">
                  {d.status === STATUS.DITERIMA && (
                    <p className="text-xs font-medium text-emerald-600 flex items-center gap-1.5">
                      <span></span> Selamat! Berkas telah disetujui untuk arsip repositori perpustakaan.
                    </p>
                  )}
                  {d.status === STATUS.PENDING && (
                    <p className="text-xs font-medium text-amber-600/90 flex items-center gap-1.5">
                      <span></span> Berkas berada dalam antrean peninjauan oleh tim administrasi prodi Anda.
                    </p>
                  )}
                  {d.status === STATUS.DITOLAK && (
                    <div className="p-4 bg-rose-50/60 border border-rose-100 rounded-2xl space-y-1.5 max-w-2xl">
                      <p className="text-xs font-bold text-rose-900 flex items-center gap-1">
                        Alasan Penolakan Tim Prodi:
                      </p>
                      <p className="text-xs text-rose-800 leading-relaxed font-medium bg-white/60 p-2.5 border border-rose-100/50 rounded-xl shadow-inner">
                        {d.alasanPenolakan || "Mohon maaf, periksa kembali kesesuaian berkas fisik utama Anda."}
                      </p>
                    </div>
                  )}
                </div>

                {/* TOMBOL DOWNLOAD / RE-UPLOAD */}
                <div className="shrink-0 self-stretch sm:self-auto flex items-end">
                  {d.status === STATUS.DITERIMA ? (
                    <button
                      onClick={() => handleDownload(d.pdfUrl)}
                      className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 rounded-xl shadow-sm transition-all text-center"
                    >
                      Unduh Salinan Berkas
                    </button>
                  ) : (
                    d.status === STATUS.DITOLAK && (
                      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide block text-left sm:text-right">
                        Silakan Upload Ulang
                      </span>
                    )
                  )}
                </div>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}
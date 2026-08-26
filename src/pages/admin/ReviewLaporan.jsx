import { useEffect, useMemo, useState } from "react";
import PDFPreview from "../../components/PDFPreview";
import { STATUS } from "../../constants/status";
import { adminListDocuments, setDocumentStatus } from "../../api/documents";

export default function ReviewLaporan() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [openPreview, setOpenPreview] = useState(false);
  const [filterProdi, setFilterProdi] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // modal penolakan
  const [openReject, setOpenReject] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const reviewFiles = useMemo(
    () => files.filter((f) => f.status === STATUS.PENDING),
    [files]
  );

const fetchPending = async () => {
  setLoading(true);
  setMessage("");

  try {
    const params = {
      status: STATUS.PENDING,
      page,
      limit: 12,
    };

    if (filterProdi) {
      params.prodi = filterProdi;
    }

    const { documents, totalPages } = await adminListDocuments(params);

    setFiles(documents || []);
    setTotalPages(totalPages || 1);

    if (selectedFile) {
      const still = (documents || []).find((d) => d.id === selectedFile.id);
      if (!still) setSelectedFile(null);
      else setSelectedFile(still);
    }
  } catch (err) {
    setMessage(
      err?.userMessage ||
      err?.response?.data?.message ||
      "Gagal memuat data."
    );
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchPending();
}, [filterProdi, page]);

  const handleTerima = async (fileId) => {
    setMessage("");
    setLoading(true);
    try {
      await setDocumentStatus(fileId, STATUS.DITERIMA);
      setFiles((prev) => prev.filter((f) => f.id !== fileId));
      if (selectedFile?.id === fileId) setSelectedFile(null);
      setMessage("Dokumen diterima. Notifikasi sistem berhasil dikirim.");
    } catch (err) {
      setMessage(
        err?.userMessage ||
          err?.response?.data?.message ||
          "Gagal menerima dokumen."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTolakSubmit = async () => {
    if (!selectedFile?.id) return;

    const alasan = rejectReason.trim();
    if (!alasan) {
      setMessage("Alasan penolakan wajib diisi.");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      await setDocumentStatus(selectedFile.id, STATUS.DITOLAK, alasan);
      setFiles((prev) => prev.filter((f) => f.id !== selectedFile.id));
      setSelectedFile(null);

      setOpenReject(false);
      setRejectReason("");

      setMessage("Dokumen ditolak. Alasan penolakan telah dikirim ke mahasiswa.");
    } catch (err) {
      setMessage(
        err?.userMessage ||
          err?.response?.data?.message ||
          "Gagal menolak dokumen."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatTanggal = (iso) => {
    if (!iso) return "-";
    try {
      return new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
    } catch {
      return iso;
    }
  };

  const openRejectModal = () => {
    if (!selectedFile?.id) return;
    setRejectReason("");
    setOpenReject(true);
  };

  return (
    <div className="px-6 py-8 mx-auto max-w-7xl min-h-screen bg-gray-50/50">
      
      <div className="mb-8 p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Review Laporan Mahasiswa
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Review dan verifikasi dokumen Skripsi dan Kerja Praktek.
            </p>
          </div>
        </div>
        
        {loading && (
          <div className="flex items-center gap-2.5 self-start md:self-auto px-4 py-2 text-xs font-semibold text-white bg-black/15 rounded-full animate-pulse border border-white/10 shadow-sm">
            <span className="w-2.5 h-2.5 bg-green-400 rounded-full"></span>
            Memproses data...
          </div>
        )}
      </div>

      {/* Alert Message */}
      {message && (
        <div className={`p-4 mb-6 text-sm border rounded-xl flex items-center gap-2.5 shadow-sm backdrop-blur ${
          message.includes("Gagal") || message.includes("wajib")
            ? "text-red-800 border-red-200/80 bg-red-50/80"
            : "text-green-800 border-green-200/80 bg-green-100/80"
        }`}>
          <span className="text-lg">{message.includes("Gagal") ? "⚠️" : "✨"}</span> {message}
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
        
        {/* Kolom Kiri: Daftar Laporan */}
        <div className="p-5 bg-white border border-gray-100 shadow-sm rounded-2xl flex flex-col h-[600px]">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div>

            <div className="mt-3">
              <FilterSelect
                value={filterProdi}
                onChange={(value) => {
                setFilterProdi(value);
                setPage(1);
              }}
                options={[
                  { label: "Semua Program Studi", value: "" },
                  { label: "Informatika (IF)", value: "IF" },
                  { label: "Sistem Informasi (SI)", value: "SI" },
                ]}
              />
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Total: {reviewFiles.length} Dokumen
            </p>
          </div>

          <button
            type="button"
            onClick={fetchPending}
            disabled={loading}
            className="sm:w-auto px-1 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/15 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-1"
          >
            <span className={`inline-block ${loading ? "animate-spin" : ""}`}></span>
           Refresh
          </button>
          </div>

          <div className="overflow-y-auto flex-1 pr-1 space-y-3 custom-scrollbar">
            {loading && reviewFiles.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">Memuat dokumen...</div>
            ) : reviewFiles.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-xl text-gray-400 text-sm">
                📭 Tidak ada Dokumen pending.
              </div>
            ) : (
              reviewFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className={`group cursor-pointer border rounded-xl p-4 transition-all duration-200 text-left ${
                    selectedFile?.id === file.id
                      ? "bg-green-100/60 border-green-500 ring-1 ring-green-500 shadow-sm"
                      : "bg-white border-gray-200 hover:border-green-300 hover:bg-gray-50/50"
                  }`}
                >
                  <p className={`font-bold text-sm line-clamp-2 ${selectedFile?.id === file.id ? "text-green-800" : "text-gray-800 group-hover:text-green-700"}`}>
                    {file.judul}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5 items-center text-xs text-gray-500">
                    <span className="font-semibold text-gray-700">{file.penulis}</span>
                    <span className="text-gray-300">•</span>
                    <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded font-medium">{file.prodi}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        <div className="flex items-center justify-center gap-2 mt-5">

          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-green-100 hover:border-green-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${
                page === i + 1
                  ? "bg-white text-black border border-gray-300 shadow-sm"
                  : "bg-white border border-gray-200 hover:bg-green-100 hover:border-green-500"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-green-100 hover:border-green-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            →
          </button>

        </div>
        </div>

        {/* Kolom Kanan: Detail Laporan */}
        <div className="p-6 bg-white border border-gray-100 shadow-sm lg:col-span-2 rounded-2xl min-h-[600px] flex flex-col justify-between">
          {selectedFile ? (
            <div className="flex flex-col h-full justify-between flex-1">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="text-xl font-extrabold tracking-tight text-gray-900 leading-snug">
                    {selectedFile.judul}
                  </h2>
                  <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200 rounded-full flex items-center gap-1 flex-shrink-0 animate-pulse">
                    ⏳ {selectedFile.status}
                  </span>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 mb-5 bg-gray-50 rounded-xl border border-gray-100 text-sm text-gray-700">
                  <div className="space-y-2">
                    <p><b className="text-gray-500 font-medium inline-block w-24">Nama</b>: <span className="font-semibold text-gray-900">{selectedFile.penulis}</span></p>
                    <p><b className="text-gray-500 font-medium inline-block w-24">NIM</b>: <code className="bg-gray-200/60 px-1.5 py-0.5 rounded text-xs">{selectedFile.nim}</code></p>
                    <p><b className="text-gray-500 font-medium inline-block w-24">Prodi</b>: {selectedFile.prodi}</p>
                  </div>
                  <div className="space-y-2">
                    <p><b className="text-gray-500 font-medium inline-block w-24">Tahun / Jenis</b>: {selectedFile.tahun} / <span className="capitalize">{selectedFile.tipe}</span></p>
                    <p><b className="text-gray-500 font-medium inline-block w-24">Diunggah</b>: {formatTanggal(selectedFile.createdAt)}</p>
                    <p><b className="text-gray-500 font-medium inline-block w-24">Kata Kunci</b>: <span className="text-xs italic text-gray-600">{(selectedFile.keywords || []).join(", ") || "-"}</span></p>
                  </div>
                </div>

                {/* Abstrak Section */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Abstrak</h3>
                  <p className="text-sm text-gray-600 leading-relaxed bg-white border border-gray-100 p-4 rounded-xl shadow-inner max-h-48 overflow-y-auto whitespace-pre-line">
                    {selectedFile.abstrak || "Tidak ada abstrak untuk laporan ini."}
                  </p>
                </div>
              </div>

              {/* Action Buttons Section */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100 mt-auto">
                <button
                  onClick={() => setOpenPreview(true)}
                  className="px-4 py-2.5 text-sm font-semibold text-green-700 bg-green-100 hover:bg-green-100 border border-green-200 rounded-xl transition-all flex items-center gap-1.5"
                >
                  📄 Preview Dokumen
                </button>

                <div className="flex gap-2 ml-auto w-full sm:w-auto justify-end">
                  <button
                    onClick={openRejectModal}
                    disabled={loading}
                    className="w-1/2 sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    ❌ Tolak
                  </button>
                  <button
                    onClick={() => handleTerima(selectedFile.id)}
                    disabled={loading}
                    className="w-1/2 sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/10 hover:shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    🚀 Terima
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full py-20 text-gray-400">
              <span className="text-5xl mb-3">📂</span>
              <p className="text-sm font-medium">Pilih salah satu usulan laporan di sebelah kiri untuk melihat detail peninjauan.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Preview PDF */}
      {openPreview && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-5xl h-[90vh] rounded-3xl shadow-2xl relative overflow-hidden border border-gray-100 flex flex-col">
            <div className="p-4 font-bold text-gray-800 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <span className="flex items-center gap-2 text-green-700">📃 File Preview: <span className="text-gray-600 text-sm font-medium max-w-md truncate">{selectedFile.judul}</span></span>
              <button
                onClick={() => setOpenPreview(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 bg-white hover:bg-gray-100 border border-gray-200 rounded-full transition-all font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 p-4 bg-gray-100 overflow-auto">
              <PDFPreview url={selectedFile.pdfUrl} />
            </div>
          </div>
        </div>
      )}

      {/* Modal Tolak (Alasan Penolakan) */}
      {openReject && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl border border-gray-100 animate-scale-up">
            <h3 className="mb-2 text-lg font-bold text-gray-900 flex items-center gap-2">
              🛑 Alasan Penolakan Dokumen
            </h3>
            <p className="mb-4 text-xs text-gray-500 leading-snug">
              Berikan catatan penolakan yang jelas untuk judul: <br/><i className="font-semibold text-gray-700">"{selectedFile.judul}"</i>
            </p>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full h-32 p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all placeholder:text-gray-400 resize-none"
              placeholder="Contoh: Format penulisan bab abstrak tidak sesuai pedoman halaman 12..."
              disabled={loading}
            />

            <div className="flex justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setOpenReject(false)}
                className="px-4 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-100 border border-gray-200 rounded-xl transition-all"
                disabled={loading}
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleTolakSubmit}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm transition-all"
                disabled={loading}
              >
                {loading ? "Memproses..." : "Tolak & Kirim Catatan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function FilterSelect({
  value,
  onChange,
  options,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const selected =
    options.find((o) => o.value === value)?.label ||
    "Pilih...";

  return (
    <div className="relative w-full">
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl text-left flex justify-between items-center focus:ring-2 ring-green-500/20 transition-all shadow-sm"
      >
        <span className="text-gray-800">{selected}</span>
        <span className="text-gray-400">▼</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 mt-1 overflow-hidden py-1 animate-in fade-in zoom-in-95 duration-200">
          {options.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                onChange(item.value);
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-3 text-sm hover:bg-green-100 hover:text-green-700 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
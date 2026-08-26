import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiFileText, FiInfo, FiDownload, FiMaximize2 } from "react-icons/fi";
import PDFPreview from "../components/PDFPreview";
import { getPublicDocumentById } from "../api/documentsPublic";

export default function DetailPage() {
  const { id } = useParams();
  const [file, setFile] = useState(null);
  const [openPreview, setOpenPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const res = await getPublicDocumentById(id);
        setFile(res.document);
      } catch (err) {
        setMessage(err?.userMessage || "Dokumen tidak ditemukan.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20 text-emerald-600 animate-pulse">Memuat data arsip...</div>;
  if (!file) return <div className="text-center py-20 text-gray-400">{message}</div>;

  return (
    <div className="max-w-6xl px-4 py-10 mx-auto animate-fade-in">
      
      {/* Tombol Kembali */}
      <Link 
        to="/beranda" 
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-emerald-700 transition-all mb-8"
      >
        <FiArrowLeft /> Kembali ke Beranda
      </Link>

      {/* Header */}
      <div className="mb-10">
        <span className="px-3 py-1 mb-4 inline-block text-[10px] font-black uppercase tracking-widest text-emerald-100 bg-emerald-600 rounded-full">
          {file.tipe} • {file.tahun}
        </span>
        <h1 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight">
          {file.judul}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Kolom Informasi */}
        <div className="space-y-6">
          <div className="p-6 bg-white border border-gray-100 shadow-xs rounded-3xl">
            <div className="flex items-center gap-2 mb-6 text-emerald-700 font-bold">
              <FiInfo /> <h2>Detail Arsip</h2>
            </div>
            <ul className="space-y-4 text-sm">
              {[
                { label: "Penulis", val: file.penulis },
                { label: "NIM", val: file.nim },
                { label: "Prodi", val: file.prodi },
                { label: "Pembimbing", val: (file.pembimbing || []).join(", ") }
              ].map((item, i) => (
                <li key={i} className="flex flex-col border-b border-gray-50 pb-2">
                  <span className="text-[10px] font-black uppercase text-gray-400">{item.label}</span>
                  <span className="font-semibold text-gray-700">{item.val || "-"}</span>
                </li>
              ))}
            </ul>

           <div className="mt-8 space-y-3">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setOpenPreview(true)}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition active:scale-95"
              >
                <FiMaximize2 />
                Preview
              </button>

              {file.pdfUrl && (
                <a
                  href={file.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:border-emerald-600 hover:text-emerald-600 transition"
                >
                  <FiDownload />
                  Download
                </a>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-yellow-50 border border-yellow-200 p-4">
              <p className="text-sm text-gray-700">
                Preview dan download dokumen hanya tersedia untuk pengguna yang telah login.
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Silakan login atau daftar sebagai mahasiswa untuk mengakses dokumen secara penuh.
              </p>
            </div>
          )}

        </div>
          </div>
        </div>

        {/* Kolom Abstrak (Teks Rata Kiri-Kanan) */}
        <div className="lg:col-span-2 space-y-8">
          <div className="p-8 bg-white border border-gray-100 shadow-xs rounded-3xl">
            <div className="flex items-center gap-2 mb-6 text-emerald-700 font-bold">
              <FiFileText /> <h2>Abstrak</h2>
            </div>
           <p className="text-sm leading-8 text-gray-600 text-justify break-words">
            {file.abstrak || "Tidak ada abstrak tersedia."}
          </p>
          </div>
        </div>
      </div>

      {/* Modal Preview */}
      {isLoggedIn && openPreview && file?.pdfUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-5xl h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-bold text-gray-800 text-sm">Preview Naskah</span>
              <button 
                onClick={() => setOpenPreview(false)} 
                className="text-gray-400 hover:text-gray-900 text-xl font-bold px-2"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 p-2 bg-gray-50">
              <PDFPreview url={file.pdfUrl} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
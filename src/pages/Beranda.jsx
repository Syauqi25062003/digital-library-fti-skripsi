import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import FileCard from "../components/FileCard";
import { listDocuments } from "../api/documents";

export default function Beranda() {
  const [search, setSearch] = useState("");
  const [filterProdi, setFilterProdi] = useState("");
  const [filterTahun, setFilterTahun] = useState("");
  const [filterTipe, setFilterTipe] = useState("");

  const [docs, setDocs] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 12;

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setPage(1);
  }, [filterProdi, filterTahun, filterTipe]);

  const params = useMemo(() => {
    const p = { page, limit };
    const q = search.trim();
    if (q) p.q = q;
    if (filterProdi) p.prodi = filterProdi;
    if (filterTahun) {
      const n = Number(filterTahun);
      if (!Number.isNaN(n)) p.tahun = n;
    }
    if (filterTipe) p.tipe = filterTipe;
    return p;
  }, [search, filterProdi, filterTahun, filterTipe, page]);

  const fetchDocuments = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await listDocuments(params);
      const list = res?.documents || [];
      const tp = res?.totalPages || 1;
      setDocs(list);
      setTotalPages(tp);
      if (page > tp) setPage(tp);
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Gagal memuat dokumen.");
      setDocs([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [params, page]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchDocuments();
    }, 300);
    return () => clearTimeout(t);
  }, [fetchDocuments]);

  return (
    <div className="max-w-6xl px-4 py-10 mx-auto animate-fade-in">
      {/* Tombol Kembali ke Welcome Page */}
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-emerald-700 transition-colors mb-8 group"
      >
        <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-emerald-50 transition-colors">
          <FiArrowLeft className="text-sm" />
        </div>
        Kembali ke Utama
      </Link>

      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />

      <FilterBar
        filterProdi={filterProdi}
        setFilterProdi={setFilterProdi}
        filterTahun={filterTahun}
        setFilterTahun={setFilterTahun}
        filterTipe={filterTipe}
        setFilterTipe={setFilterTipe}
      />

      {message && (
        <div className="p-4 mt-3 text-sm text-red-600 border border-red-100 rounded-2xl bg-red-50 font-medium">
          {message}
        </div>
      )}

      {loading ? (
        <p className="mt-12 text-center text-gray-400 font-medium text-sm animate-pulse">Sedang memuat koleksi...</p>
      ) : docs.length === 0 ? (
        <div className="mt-12 text-center text-gray-400">
          <p className="font-bold text-gray-600">Dokumen tidak ditemukan</p>
          <p className="text-xs">Coba gunakan kata kunci atau filter lain.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {docs.map((file) => (
              <FileCard key={file.id || file._id} file={file} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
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
      )}
        </>
      )}
    </div>
  );
}
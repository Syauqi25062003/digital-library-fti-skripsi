import { useEffect, useMemo, useState } from "react";
import FileCard from "../../components/FileCard";
import { STATUS } from "../../constants/status";
import {
  adminListDocuments,
  adminUpdateDocument,
  deleteDocument,
} from "../../api/documents";

export default function KelolaArsip() {
  const [files, setFiles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterProdi, setFilterProdi] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  

  const fetchArsip = async () => {
    setLoading(true);
    setMessage("");
    try {
     const params = {
      status: STATUS.DITERIMA,
      page,
      limit: 12,
    };
      if (filterProdi) params.prodi = filterProdi;
      const res = await adminListDocuments(params);
      setFiles(res.documents || []);
      setTotalPages(res.totalPages || 1);
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Gagal memuat arsip.");
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  fetchArsip();
}, [filterProdi, page]);

  const filteredFiles = useMemo(() => {
    return (files || []).filter((f) => f.status === STATUS.DITERIMA);
  }, [files]);

  const handleDelete = async (id) => {
    if (!confirm("Apakah Anda yakin ingin menghapus dokumen ini secara permanen dari arsip?")) return;
    try {
      await deleteDocument(id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      setMessage("Dokumen berhasil dihapus dari arsip.");
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Gagal menghapus dokumen.");
    }
  };

  const openEdit = (doc) => { setEditing(doc); setEditOpen(true); };
  const closeEdit = () => { setEditOpen(false); setEditing(null); };

  const handleSaveEdit = async (id, payload) => {
    try {
      const res = await adminUpdateDocument(id, payload);
      const updated = res?.document || res;
      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));
      setMessage("Metadata arsip dokumen berhasil diperbarui.");
      closeEdit();
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Gagal menyimpan perubahan.");
      throw err;
    }
  };

  return (
    <div className="px-6 py-8 mx-auto max-w-7xl min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="mb-8 p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Kelola Arsip</h1>
        <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">Kelola dokumen Laporan Kerja Praktek dan Skripsi yang telah disetujui.</p>
      </div>

      {message && (
        <div className={`p-4 mb-6 text-sm border rounded-xl flex items-center gap-2.5 shadow-sm ${message.includes("Gagal") ? "text-red-800 border-red-200 bg-red-50" : "text-green-800 border-green-200 bg-green-100"}`}>
          {message.includes("Gagal") ? "⚠️" : "✨"} {message}
        </div>
      )}

      {/* Filter Inline Bar */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-full md:w-72">
          <FilterSelect 
            label="PROGRAM STUDI" 
            value={filterProdi} 
            onChange={setFilterProdi} 
            options={[
              {label: "Semua Program Studi", value: ""},
              {label: "Informatika (IF)", value: "IF"},
              {label: "Sistem Informasi (SI)", value: "SI"}
            ]} 
          />
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid items-stretch grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFiles.map((file) => (
          <div key={file.id} className="relative group rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all bg-white">
            <FileCard file={file} />
            <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all bg-white/90 p-1 rounded-xl shadow-md border border-gray-100">
              <button onClick={() => openEdit(file)} className="px-2.5 py-1.5 text-xs font-bold text-amber-700 bg-amber-50 rounded-lg">✏️ Edit</button>
              <button onClick={() => handleDelete(file.id)} className="px-2.5 py-1.5 text-xs font-bold text-white bg-red-600 rounded-lg">🗑️ Hapus</button>
            </div>
          </div>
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
      {editOpen && editing && <EditMetadataModal open={editOpen} doc={editing} onClose={closeEdit} onSave={handleSaveEdit} />}
    </div>
  );
}

/* KOMPONEN FILTER SELECT (DROPDOWN STYLE) */
function FilterSelect({ label, value, onChange, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find((o) => o.value === value)?.label || options[0]?.label;

  return (
    <div className="relative w-full">
      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-0.5 tracking-wider">
        {label}
      </label>
      <button 
        type="button" 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl text-left flex justify-between items-center focus:ring-2 ring-green-500/20 transition-all shadow-sm"
      >
        <span className="text-gray-800">{selectedLabel}</span>
        <span className="text-gray-400">▼</span>
      </button>
      
      {isOpen && (
        <>
          {/* Overlay klik luar untuk menutup dropdown */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          
          {/* Menu Dropdown */}
          <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 mt-1 overflow-hidden py-1 animate-in fade-in zoom-in-95 duration-200">
            {options.map((o) => (
              <button 
                key={o.value} 
                onClick={() => { onChange(o.value); setIsOpen(false); }} 
                className="w-full text-left px-4 py-3 text-sm hover:bg-green-100 hover:text-green-700 transition-colors"
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
function EditMetadataModal({ open, doc, onClose, onSave }) {
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const normalizeArray = (v) => {
    if (!v) return [];
    if (Array.isArray(v)) return v.filter(Boolean).map(String);
    return String(v).split(",").map((s) => s.trim()).filter(Boolean);
  };

  const [judul, setJudul] = useState(doc?.judul || "");
  const [penulis, setPenulis] = useState(doc?.penulis || "");
  const [nim, setNim] = useState(doc?.nim || "");
  const [prodi, setProdi] = useState(doc?.prodi || "IF");
  const [tipe, setTipe] = useState(doc?.tipe || "Skripsi");
  const [tahun, setTahun] = useState(doc?.tahun ? String(doc.tahun) : "");
  const [pembimbing, setPembimbing] = useState(normalizeArray(doc?.pembimbing));
  const [keywords, setKeywords] = useState(normalizeArray(doc?.keywords));
  const [abstrak, setAbstrak] = useState(
    Array.isArray(doc?.abstrak) ? doc.abstrak.join("\n") : (doc?.abstrak || "")
  );

  useEffect(() => {
    if (!open) return;
    setErrMsg("");
    setJudul(doc?.judul || "");
    setPenulis(doc?.penulis || "");
    setNim(doc?.nim || "");
    setProdi(doc?.prodi || "IF");
    setTipe(doc?.tipe || "Skripsi");
    setTahun(doc?.tahun ? String(doc.tahun) : "");
    setPembimbing(normalizeArray(doc?.pembimbing));
    setKeywords(normalizeArray(doc?.keywords));
    setAbstrak(Array.isArray(doc?.abstrak) ? doc.abstrak.join("\n") : (doc?.abstrak || ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const validate = () => {
    if (!judul.trim()) return "Judul laporan wajib diisi.";
    if (!penulis.trim()) return "Nama penulis wajib diisi.";
    if (!nim.trim()) return "NIM mahasiswa wajib diisi.";
    if (!prodi) return "Program studi wajib dipilih.";
    if (!tipe) return "Jenis dokumen wajib dipilih.";
    if (!tahun.trim()) return "Tahun publikasi wajib diisi.";
    if (!/^\d{4}$/.test(tahun.trim())) return "Format tahun tidak valid (harus 4 digit angka).";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");

    const errorValidation = validate();
    if (errorValidation) {
      setErrMsg(errorValidation);
      return;
    }

    setSaving(true);
    try {
      const payload = {
        judul: judul.trim(),
        penulis: penulis.trim(),
        nim: nim.trim(),
        prodi,
        tipe,
        tahun: Number(tahun),
        pembimbing,
        keywords,
        abstrak: abstrak || "",
      };

      await onSave(doc.id, payload);
    } catch (err) {
      setErrMsg(err?.userMessage || err?.response?.data?.message || "Gagal menyimpan perubahan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl relative max-h-[85vh] flex flex-col border border-gray-100 overflow-hidden animate-scale-up">
        
        {/* Close Button Header */}
        <button
          onClick={onClose}
          className="absolute w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 bg-gray-50 border border-gray-200 rounded-full right-4 top-4 hover:shadow-sm transition-all font-bold text-sm z-20"
          type="button"
          disabled={saving}
        >
          ✕
        </button>

        {/* Sticky Header Modal */}
        <div className="p-6 bg-gray-50 border-b border-gray-100 pr-16 flex-shrink-0">
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <span>📝</span> Edit Metadata Arsip
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Modifikasi data laporan yang sudah terarsipkan untuk perbaikan penulisan indeks repositori.
          </p>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-5 overflow-y-auto custom-scrollbar bg-white">
          {errMsg && (
            <div className="p-3.5 text-xs font-semibold text-red-800 border border-red-200 rounded-xl bg-red-50 flex items-center gap-2">
              ⚠️ {errMsg}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputField label="Judul Laporan" value={judul} onChange={setJudul} />
            <InputField label="Nama Penulis" value={penulis} onChange={setPenulis} />
            <InputField label="NIM Mahasiswa" value={nim} onChange={setNim} />

            <SelectField
              label="Program Studi"
              value={prodi}
              onChange={setProdi}
              options={[
                { value: "IF", label: "Informatika (IF)" },
                { value: "SI", label: "Sistem Informasi (SI)" },
              ]}
            />

            <SelectField
              label="Jenis Dokumen"
              value={tipe}
              onChange={setTipe}
              options={[
                { value: "Skripsi", label: "Skripsi / TA" },
                { value: "Laporan KP", label: "Laporan Kerja Praktek" },
              ]}
            />

            <InputField label="Tahun Terbit" value={tahun} onChange={setTahun} type="number" />

            <TagInput label="Dosen Pembimbing" values={pembimbing} setValues={setPembimbing} placeholder="Ketik nama dosen lalu tekan Enter" />
            <TagInput label="Kata Kunci / Tag" values={keywords} setValues={setKeywords} placeholder="Ketik kata kunci lalu tekan Enter" />
          </div>

          <TextAreaField label="Abstrak / Executive Summary" value={abstrak} onChange={setAbstrak} />
        </form>

        {/* Sticky Footer Modal */}
        <div className="flex justify-end gap-2.5 p-4 bg-gray-50 border-t border-gray-100 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-gray-600 bg-white hover:bg-gray-100 border border-gray-200 rounded-xl transition-all"
            disabled={saving}
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm transition-all"
            disabled={saving}
          >
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ */
/* SUB-KOMPONEN FORM REFACTOR PREMIUM                           */
/* ============================================================ */
function InputField({ label, value, onChange, type = "text" }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-sm"
        placeholder={`Masukkan ${label.toLowerCase()}`}
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer shadow-sm"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({ label, value, onChange }) {
  return (
    <div className="md:col-span-2 flex flex-col">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-40 px-4 py-3 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none shadow-sm"
        placeholder={`Tuliskan deskripsi teks ${label.toLowerCase()}`}
      />
    </div>
  );
}

function TagInput({ label, values, setValues, placeholder }) {
  const [input, setInput] = useState("");

  const addValue = (val) => {
    const v = (val || "").trim();
    if (!v) return;

    const exists = (values || []).some((x) => String(x).toLowerCase() === v.toLowerCase());
    if (exists) return;

    setValues([...(values || []), v]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addValue(input);
      setInput("");
    }
  };

  const removeAt = (idx) => {
    setValues((values || []).filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <div className="flex flex-wrap gap-2 p-2 min-h-[46px] bg-white border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 transition-all shadow-sm">
        {(values || []).map((v, idx) => (
          <span
            key={`${v}-${idx}`}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-green-700 bg-green-100 border border-green-200 rounded-lg shadow-sm"
          >
            {v}
            <button
              type="button"
              onClick={() => removeAt(idx)}
              className="w-4 h-4 ml-0.5 rounded-full flex items-center justify-center font-bold text-green-400 hover:bg-green-100 hover:text-red-600 transition-all"
              aria-label="Remove"
            >
              ×
            </button>
          </span>
        ))}

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={values.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[140px] text-sm bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
        />
      </div>
      <p className="mt-1 text-[11px] text-gray-400">Tekan Enter untuk menyimpan satu entri tag.</p>
    </div>
  );
}
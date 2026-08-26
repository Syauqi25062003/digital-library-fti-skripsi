import { useEffect, useState } from "react";
import { uploadDocument } from "../../api/documents";

export default function UploadManual() {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");
  const [tipe, setTipe] = useState("Skripsi");
  const [tahun, setTahun] = useState("");
  const [kataKunci, setKataKunci] = useState([]);
  const [inputKeyword, setInputKeyword] = useState("");
  const [abstrak, setAbstrak] = useState("");
  const [filePdf, setFilePdf] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

    // Tambahkan state ini di atas
  const [pembimbingList, setPembimbingList] = useState([]);
  const [inputPembimbing, setInputPembimbing] = useState("");

  // Tambahkan fungsi handler ini
  const handlePembimbingKeyDown = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const value = inputPembimbing.trim();
    if (!value) return;

    const exists = pembimbingList.some((p) => p.toLowerCase() === value.toLowerCase());
    if (exists) return;

    setPembimbingList([...pembimbingList, value]);
    setInputPembimbing("");
  };
    const handleKeywordKeyDown = (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();

      const value = inputKeyword.trim();
      if (!value) return;

      const exists = kataKunci.some((k) => k.toLowerCase() === value.toLowerCase());
      if (exists) return;

      setKataKunci([...kataKunci, value]);
      setInputKeyword("");
    };

  const handlePdfChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setMessage("Gagal: Harap pilih berkas dengan format PDF asli!");
      setFilePdf(null);
      setPreviewUrl("");
      return;
    }

    setMessage("");
    setFilePdf(file);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

if (!judul || !penulis || !nim || !prodi || !tahun || !filePdf || pembimbingList.length === 0) {
    setMessage("Isi semua bidang wajib termasuk Dosen Pembimbing.");
    return;
  }

setLoading(true);
    try {
      // 1. Buat FormData untuk menggabungkan file dan data teks
      const formData = new FormData();
      formData.append("judul", judul);
      formData.append("penulis", penulis);
      formData.append("nim", nim);
      formData.append("prodi", prodi);
      formData.append("tipe", tipe);
      formData.append("tahun", Number(tahun));
      formData.append("abstrak", abstrak);
      
      // 2. Kirim array sebagai string JSON agar bisa diproses backend
      formData.append("pembimbing", JSON.stringify(pembimbingList));
      formData.append("keywords", JSON.stringify(kataKunci));
      
      // 3. Kirim file PDF
      formData.append("file", filePdf);

      // 4. Kirim ke API
      const res = await uploadDocument(formData);

      setMessage(res.message || "Dokumen berhasil diarsipkan ke dalam sistem.");

      // 5. Reset semua state form
      setJudul("");
      setPenulis("");
      setNim("");
      setProdi("");
      setTipe("Skripsi");
      setTahun("");
      setPembimbingList([]); // Reset array pembimbing
      setInputPembimbing(""); // Reset input pembimbing
      setKataKunci([]);
      setInputKeyword("");
      setAbstrak("");
      setFilePdf(null);

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
      
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Proses unggah gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-8 mx-auto max-w-7xl min-h-screen bg-gray-50/50">
      
      {/* BANNER HEADER (Tema Hijau Solid Premium) */}
      <div className="mb-8 p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Unggah Dokumen Admin
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Unggah dokumen Laporan Kerja Praktek Dan Skripsi ke repositori.
            </p>
          </div>
        </div>
      </div>

      {/* Alert Message */}
      {message && (
        <div className={`p-4 mb-6 text-sm border rounded-xl flex items-center gap-2.5 shadow-sm backdrop-blur ${
          message.includes("gagal") || message.includes("Gagal") || message.includes("wajib")
            ? "text-red-800 border-red-200/80 bg-red-50/80"
            : "text-green-800 border-green-200/80 bg-green-100/80"
        }`}>
          <span className="text-lg">{message.includes("gagal") || message.includes("Gagal") ? "⚠️" : "✨"}</span> {message}
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        
        <form onSubmit={handleSubmit} className="lg:col-span-2 p-6 md:p-8 bg-white border border-gray-100 shadow-sm rounded-2xl space-y-6">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-800">Formulir Metadata Laporan</h2>
            <p className="text-xs text-gray-400">Pastikan kecocokan berkas PDF dengan identitas di bawah ini.</p>
          </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="md:col-span-2">
                <InputField
                    label="Judul Laporan Kerja Praktik / Skripsi"
                    value={judul}
                    onChange={setJudul}
                    placeholder="Masukkan judul laporan..."
                    required
                />
            </div>

            <InputField
                label="Nama Penulis"
                value={penulis}
                onChange={setPenulis}
                placeholder="Nama lengkap mahasiswa"
                required
            />

            <InputField
                label="NIM Mahasiswa"
                value={nim}
                onChange={setNim}
                placeholder="Contoh: 10121001"
                required
            />

            <FilterSelect
            label="Program Studi"
            value={prodi}
            onChange={setProdi}
            options={[
              { label: "Informatika (IF)", value: "IF" },
              { label: "Sistem Informasi (SI)", value: "SI" },
            ]}
          />

          <FilterSelect
            label="Jenis Dokumen"
            value={tipe}
            onChange={setTipe}
            options={[
              { label: "Skripsi", value: "Skripsi" },
              { label: "Laporan Kerja Praktik (KP)", value: "Laporan KP" },
            ]}
          />

            <InputField label="Tahun Publikasi" value={tahun} onChange={setTahun} type="number" placeholder="Contoh: 2026" required />
            {/* Ganti InputField untuk Pembimbing dengan struktur ini */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1.5">Dosen Pembimbing <span className="text-red-500">*</span></label>
              <div className="flex flex-wrap gap-2 p-2.5 min-h-[46px] bg-white border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 transition-all shadow-sm">
                {pembimbingList.map((p, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-lg animate-scale-in"
                  >
                    {p}
                    <button
                      type="button"
                      onClick={() => setPembimbingList(pembimbingList.filter((_, i) => i !== index))}
                      className="w-4 h-4 ml-0.5 rounded-full flex items-center justify-center font-bold text-green-400 hover:text-red-600"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={inputPembimbing}
                  onChange={(e) => setInputPembimbing(e.target.value)}
                  onKeyDown={handlePembimbingKeyDown}
                  placeholder={pembimbingList.length === 0 ? "Ketik nama dosen lalu Enter" : ""}
                  className="flex-1 text-sm bg-transparent outline-none min-w-[150px] text-gray-700 placeholder:text-gray-400 font-medium"
                />
              </div>
            </div>

            {/* Kata Kunci Input Panel */}
            <div className="md:col-span-2 flex flex-col">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Kata Kunci (Keywords)</label>
              <div className="flex flex-wrap items-center gap-2 p-2.5 min-h-[46px] bg-white border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 shadow-xs transition-all">
                {kataKunci.map((kw, index) => (
                  <span
                    key={`${kw}-${index}`}
                   className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-lg animate-scale-in"
                  >
                    {kw}
                    <button
                      type="button"
                      onClick={() => setKataKunci(kataKunci.filter((_, i) => i !== index))}
                      className="w-4 h-4 ml-0.5 rounded-full flex items-center justify-center font-bold text-green-400 hover:bg-green-100 hover:text-red-600 transition-all"
                      aria-label={`hapus ${kw}`}
                    >
                      ×
                    </button>
                  </span>
                ))}

                <input
                  type="text"
                  value={inputKeyword}
                  onChange={(e) => setInputKeyword(e.target.value)}
                  onKeyDown={handleKeywordKeyDown}
                  placeholder={kataKunci.length === 0 ? "Ketik kata kunci lalu tekan Enter" : ""}
                  className="flex-1 text-sm bg-transparent outline-none min-w-[150px] text-gray-700 placeholder:text-gray-400 font-medium"
                />
              </div>
            </div>
          </div>

          <TextAreaField label="Abstrak" value={abstrak} onChange={setAbstrak} placeholder="Tuliskan intisari dari dokumen di sini..." required={false} />

          {/* Upload PDF Box Area */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Berkas Utama PDF <span className="text-red-500">*</span></label>
            <div className="relative border-2 border-dashed border-gray-200 hover:border-green-400 bg-gray-50/30 hover:bg-green-100/10 rounded-2xl p-6 transition-all duration-200 text-center cursor-pointer group">
              <input
                type="file"
                accept="application/pdf"
                required={!filePdf}
                onChange={handlePdfChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="space-y-1.5 pointer-events-none">
                <span className="text-3xl inline-block group-hover:scale-110 transition-transform duration-200">📂</span>
                <p className="text-sm font-bold text-gray-700">
                  {filePdf ? "Ganti Berkas Terpilih" : "Pilih atau Seret Berkas PDF"}
                </p>
                <p className="text-xs text-gray-400">
                  {filePdf ? `Berkas aktif: ${filePdf.name}` : "Maksimum ukuran dokumen disesuaikan kebijakan server."}
                </p>
              </div>
            </div>
          </div>

          {/* Preview PDF */}
          {previewUrl && (
            <div className="overflow-hidden border border-gray-100 bg-gray-100 rounded-2xl shadow-inner">
              <p className="p-3 text-xs font-bold uppercase tracking-wider text-green-700 bg-green-100/60 border-b border-gray-100 flex items-center gap-2">
                <span>👁️</span> Tinjauan Cepat Dokumen PDF
              </p>
              <iframe src={previewUrl} title="Preview PDF" className="w-full h-72 border-none"></iframe>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/10 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Sedang Mengunggah Dokumen...
              </>
            ) : (
              "Simpan & Publikasikan Berkas"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ============================================================ */
/* SUB-KOMPONEN KECIL (Sudah Di-Refactor dengan Desain Premium) */
/* ============================================================ */
function InputField({ label, value, onChange, type = "text", placeholder = "", required = true }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 placeholder:text-gray-400/80 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-sm"
      />
    </div>
  );
}

function FilterSelect({ label, value, onChange, options, required = true }) {
  const [isOpen, setIsOpen] = useState(false);
  // Mencari label berdasarkan nilai yang terpilih
  const selectedLabel = options.find((o) => o.value === value)?.label || "Pilih opsi...";

  return (
    <div className="relative w-full">
      <label className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {/* Tombol pemicu dropdown dengan style yang sama dengan InputField */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-left flex justify-between items-center text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-sm"
      >
        <span className={!value ? "text-gray-400" : "text-gray-700"}>{selectedLabel}</span>
        <span className="text-gray-400 text-[10px]">▼</span>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 mt-1.5 py-1 max-h-60 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-green-100 transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
function TextAreaField({ label, value, onChange, placeholder = "", required = true }) {
  return (
    <div className="md:col-span-2 flex flex-col">
      <label className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-32 px-4 py-3 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 placeholder:text-gray-400/80 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none shadow-sm"
      ></textarea>
    </div>
  );
}
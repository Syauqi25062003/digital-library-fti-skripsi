import { useState } from "react";
import { api } from "../../api/http"; // axios instance

export default function UploadLaporan() {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");
  const [tipe, setTipe] = useState("Skripsi");
  const [tahun, setTahun] = useState("");

  // pembimbing jadi chips (array)
  const [pembimbing, setPembimbing] = useState([]);
  const [inputPembimbing, setInputPembimbing] = useState("");

  const [kataKunci, setKataKunci] = useState([]);
  const [inputKeyword, setInputKeyword] = useState("");

  const [abstrak, setAbstrak] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleKeywordKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const value = inputKeyword.trim();
      if (!value) return;

      const exists = kataKunci.some((k) => k.toLowerCase() === value.toLowerCase());
      if (exists) return;

      setKataKunci([...kataKunci, value]);
      setInputKeyword("");
    }
  };

  const handlePembimbingKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const value = inputPembimbing.trim();
      if (!value) return;

      const exists = pembimbing.some((p) => p.toLowerCase() === value.toLowerCase());
      if (exists) return;

      setPembimbing([...pembimbing, value]);
      setInputPembimbing("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    if (!file) {
      setMessage("File PDF laporan ilmiah wajib diunggah.");
      return;
    }
    if (!judul || !penulis || !nim || !prodi || !tipe || !tahun) {
      setMessage("Mohon lengkapi seluruh bidang formulir wajib.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("judul", judul);
      formData.append("penulis", penulis);
      formData.append("nim", nim);
      formData.append("prodi", prodi); 
      formData.append("tipe", tipe);   
      formData.append("tahun", tahun);
      formData.append("abstrak", abstrak);
      formData.append("pembimbing", JSON.stringify(pembimbing));
      formData.append("keywords", JSON.stringify(kataKunci));
      formData.append("file", file);

      const res = await api.post("/documents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setIsSuccess(true);
      setMessage(res?.data?.message || res?.message || "Dokumen berhasil diunggah ke sistem repositori!");

      // reset form setelah sukses
      setJudul("");
      setPenulis("");
      setNim("");
      setProdi("");
      setTipe("Skripsi");
      setTahun("");
      setPembimbing([]);
      setInputPembimbing("");
      setKataKunci([]);
      setInputKeyword("");
      setAbstrak("");
      setFile(null);
    } catch (err) {
      setIsSuccess(false);
      setMessage(err?.response?.data?.message || "Gagal mengunggah dokumen. Silakan periksa kembali berkas Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-1 py-4 mx-auto max-w-6xl space-y-8 animate-fade-in">
      
      {/* HEADER BANNER */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Unggah Dokumen</h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Serahkan dokumen skripsi atau laporan KP Anda langsung ke sistem validasi prodi.
            </p>
          </div>
        </div>
      </div>
      {/* FEEDBACK NOTIFIKASI */}
      {message && (
        <div
          className={`p-4 text-sm font-semibold rounded-2xl flex items-center gap-2.5 shadow-sm border ${
            isSuccess
              ? "text-green-800 bg-green-100/80 border-green-200"
              : "text-red-800 bg-red-50/80 border-red-200"
          }`}
        >
          <span>{isSuccess ? "✨" : "⚠️"}</span>
          {message}
        </div>
      )}

      {/* FORM UTAMA */}
      <form onSubmit={handleSubmit} className="p-6 md:p-8 bg-white border border-gray-100 shadow-sm rounded-3xl space-y-6">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <InputField label="Judul Laporan Kerja Praktek / Skripsi" value={judul} onChange={setJudul} />
          </div>
          <InputField label="Nama Lengkap Penulis" value={penulis} onChange={setPenulis} />
          <InputField label="Nomor Induk Mahasiswa (NIM)" value={nim} onChange={setNim} />
          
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
          
         <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField label="Tahun Kelulusan / Ajaran" value={tahun} onChange={setTahun} type="number" />

            {/* Pembimbing Chips */}
            <div className="flex flex-col">
             <label className="block mb-2 text-sm font-semibold text-gray-700">
                Dosen Pembimbing
              </label>
              <div className="flex flex-wrap items-center gap-2 p-2.5 min-h-[46px] bg-white border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 shadow-xs transition-all">
                {pembimbing.map((p, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-green-700 bg-green-100 border border-green-200/60 rounded-lg animate-scale-in"
                  >
                    {p}
                    <button
                      type="button"
                      onClick={() => setPembimbing(pembimbing.filter((_, i) => i !== index))}
                      className="font-bold text-green-500 hover:text-red-500 text-xs transition-colors"
                    >
                      ✕
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={inputPembimbing}
                  onChange={(e) => setInputPembimbing(e.target.value)}
                  onKeyDown={handlePembimbingKeyDown}
                  placeholder={pembimbing.length > 0 ? "Tambah dosen..." : "Ketik nama dosen + Tekan Enter"}
                  className="flex-1 text-sm bg-transparent outline-none min-w-[150px] text-gray-700 placeholder:text-gray-400 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Kata Kunci Chips */}
          <div className="md:col-span-2 flex flex-col">
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Kata Kunci (Keywords)
            </label>
            <div className="flex flex-wrap items-center gap-2 p-2.5 min-h-[46px] bg-white border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 shadow-xs transition-all">
              {kataKunci.map((kw, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-lg animate-scale-in"
                >
                  {kw}
                  <button
                    type="button"
                    onClick={() => setKataKunci(kataKunci.filter((_, i) => i !== index))}
                    className="font-bold text-emerald-500 hover:text-red-500 text-xs transition-colors"
                  >
                    ✕
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={inputKeyword}
                onChange={(e) => setInputKeyword(e.target.value)}
                onKeyDown={handleKeywordKeyDown}
                placeholder={kataKunci.length > 0 ? "Tambah kata kunci..." : "Ketik topik skripsi + Tekan Enter"}
                className="flex-1 text-sm bg-transparent outline-none min-w-[150px] text-gray-700 placeholder:text-gray-400 font-medium"
              />
            </div>
          </div>
        </div>

        <TextAreaField label="Abstrak Bahasa Indonesia" value={abstrak} onChange={setAbstrak} />

        {/* FILE UPLOAD DROPZONE AREA */}
        <div className="space-y-1.5">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Unggah Berkas Naskah PDF
          </label>
          <div className="relative group border-2 border-dashed border-gray-300 hover:border-green-500 bg-gray-50/50 hover:bg-white rounded-2xl p-6 text-center transition-all cursor-pointer shadow-xs">
            <input
              type="file"
              accept="application/pdf"
              required={!file}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="space-y-2 pointer-events-none">
              <span className="text-3xl block group-hover:scale-110 transition-transform duration-200">
                {file ? "📄" : "📁"}
              </span>
              {file ? (
                <div>
                  <p className="text-sm font-bold text-green-700 truncate max-w-md mx-auto">{file.name}</p>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mt-1">
                    Size: {(file.size / (1024 * 1024)).toFixed(2)} MB • Klik untuk mengganti berkas
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-bold text-gray-700">Tarik berkas PDF atau klik area ini</p>
                  <p className="text-sm text-gray-400 font-medium mt-0.5">Hanya menerima dokumen berformat PDF (Maks. 20 MB)</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ACTION BUTTON SUBMIT */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 px-6 py-3.5 font-bold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg shadow-md shadow-green-600/10 transition-all hover:shadow-lg text-sm"
          >
            {loading ? "Menyinkronkan Dokumen..." : "Kirim Dokumen ke Admin"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ===================== SUB COMPONENTS CARDS (RE-USABLE) ===================== */
function InputField({ label, value, onChange, type = "text" }) {
  return (
    <div className="flex flex-col">
      <label className="block mb-2 text-sm font-semibold text-gray-700">
    {label}
</label>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Masukkan ${label.toLowerCase()}`}
        className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium shadow-xs"
      />
    </div>
  );
}

function FilterSelect({ label, value, onChange, options, required = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find((o) => o.value === value)?.label || "Pilih opsi...";

  return (
    <div className="relative w-full">
      <label className="block mb-2 text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 text-sm bg-white border border-gray-300 rounded-lg text-left flex justify-between items-center text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-xs"
      >
        <span className={!value ? "text-gray-400" : "text-gray-700"}>{selectedLabel}</span>
        <span className="text-gray-400 text-[10px]">▼</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-50 mt-1.5 py-1 max-h-60 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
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
function TextAreaField({ label, value, onChange }) {
  return (
    <div className="flex flex-col">
      <label className="block mb-2 text-sm font-semibold text-gray-700">
    {label}
</label>
      <textarea
        value={value}
        required
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tuliskan isi abstrak dokumen Anda secara utuh di sini..."
        className="w-full h-36 px-4 py-3 text-sm bg-white border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium shadow-xs leading-relaxed"
      />
    </div>
  );
}
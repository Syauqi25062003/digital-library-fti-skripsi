import { Link } from "react-router-dom";
import { FiUser, FiBookOpen, FiCalendar, FiArrowRight } from "react-icons/fi";

export default function FileCard({ file }) {
  const abstrak = (file?.abstrak || "").toString().trim();
  const safeAbstrak = abstrak ? abstrak : "Tidak ada abstrak tersedia.";

  return (
    <div className="flex flex-col h-full p-6 transition-all duration-300 bg-white border border-green-500 shadow-xs group rounded-3xl hover:shadow-lg hover:border-emerald-100 hover:-translate-y-1">
      
      {/* ================= HEADER KARTU ================= */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 text-[10px] font-white uppercase tracking-widest text-emerald-100 bg-green-600 rounded-full">
            {file?.tipe || "Dokumen"}
          </span>
          {/* Ruang kosong di sini membuat header terasa lebih bersih */}
        </div>

        <h3 className="mb-3 text-lg font-black text-gray-800 leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
          {file?.judul || "Tanpa Judul"}
        </h3>

        {/* ================= METADATA DENGAN ICON ================= */}
        <div className="space-y-1.5 mb-4 text-[11px] text-gray-500 font-medium">
          <div className="flex items-center gap-2">
            <FiUser className="text-emerald-500" />
            <span className="truncate">{file?.penulis || "Anonim"}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiBookOpen className="text-emerald-500" />
            <span>{file?.prodi || "Prodi Umum"}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiCalendar className="text-emerald-500" />
            <span>{file?.tahun || "-"}</span>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-gray-400 line-clamp-3 text-justify border-t border-gray-50 pt-4">
          {safeAbstrak}
        </p>
      </div>

      {/* ================= FOOTER TOMBOL ================= */}
      <div className="pt-6 mt-6 border-t border-gray-50">
        <Link
          to={`/detail/${file?.id}`}
          className="group/btn flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 active:scale-95"
        >
          Lihat Detail
          <FiArrowRight className="transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
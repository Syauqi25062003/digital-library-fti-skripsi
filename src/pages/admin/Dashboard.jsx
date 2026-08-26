import { useEffect, useMemo, useState } from "react";
import { STATUS } from "../../constants/status";
import { adminListDocuments } from "../../api/documents";
import { useAuth } from "../../context/AuthContext";

// Komponen StatCard (Dipertahankan)
function StatCard({ title, value, badgeClass = "", icon }) {
  return (
    <div className="flex items-center gap-5 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl transition-all duration-300 hover:shadow-md hover:border-green-100 group">
      <div className={` ${badgeClass}`}>
        <span className="text-lg">{icon}</span>
      </div>
      <div>
        <p className="text font-medium text-gray-500 mb-0.5 text-[15px] text-center">{title}</p>
        <p className="text-2xl font-bold tracking-tight text-gra-900 text-center">{value}</p>
      </div>
    </div>
  );
}

export default function DashboardAdmin() {
  // ✨ PERBAIKAN: Ubah 'user' menjadi 'currentUser' sesuai dengan AuthContext Anda
  const { currentUser } = useAuth?.() || {};
  const [filterProdi, setFilterProdi] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [counts, setCounts] = useState({
    total: 0,
    pending: 0,
    diterima: 0,
    ditolak: 0,
  });

  // ✨ OPTIMASI: Label dinamis membaca role atau prodi dari currentUser
  const adminLabel = useMemo(() => {
  if (!currentUser) return "Administrator";

  return currentUser.name || "Administrator";
}, [currentUser]);

  const fetchCounts = async () => {
    setLoading(true);
    setMessage("");

    try {
      const baseParams = { page: 1, limit: 1 };
      if (filterProdi) baseParams.prodi = filterProdi;

      const totalRes = await adminListDocuments({ ...baseParams });
      const total = Number(totalRes?.total || 0);

      const [pendingRes, diterimaRes, ditolakRes] = await Promise.all([
        adminListDocuments({ ...baseParams, status: STATUS.PENDING }),
        adminListDocuments({ ...baseParams, status: STATUS.DITERIMA }),
        adminListDocuments({ ...baseParams, status: STATUS.DITOLAK }),
      ]);

      setCounts({
        total,
        pending: Number(pendingRes?.total || 0),
        diterima: Number(diterimaRes?.total || 0),
        ditolak: Number(ditolakRes?.total || 0),
      });
    } catch (err) {
      setMessage(err?.userMessage || err?.response?.data?.message || "Gagal memuat statistik admin.");
      setCounts({ total: 0, pending: 0, diterima: 0, ditolak: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterProdi]);

  return (
    <div className="px-6 py-8 mx-auto max-w-6xl min-h-screen bg-gray-50/50">
      
      {/* BANNER HEADER (Warna Hijau Solid Premium) */}
      <div className="mb-8 p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Dashboard Admin
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Selamat datang kembali, <span className="">{adminLabel}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Alert Message */}
      {message && (
        <div className="p-4 mb-6 text-sm text-red-800 border border-red-200/80 rounded-xl bg-red-50/80 backdrop-blur flex items-center gap-2.5 shadow-sm">
          <span className="text-lg"></span> {message}
        </div>
      )}

      {/* Filter & Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 mb-8 bg-white border border-gray-100 shadow-sm rounded-2xl">
        <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap">
            Filter Program Studi :
          </label>
          
          <FilterSelect
            value={filterProdi}
            onChange={setFilterProdi}
            disabled={loading}
            options={[
              { value: "", label: "Semua Program Studi" },
              { value: "IF", label: "Informatika (IF)" },
              { value: "SI", label: "Sistem Informasi (SI)" },
            ]}
          />
        </div>

        {/* Tombol Refresh */}
        <button
          type="button"
          onClick={fetchCounts}
          disabled={loading}
          className="w-full sm:w-auto px-5 py-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl shadow-sm shadow-green-600/15 hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span className={`inline-block ${loading ? "animate-spin" : ""}`}></span>
          {loading ? "Memuat..." : "Refresh Data"}
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Dokumen"
          value={counts.total}
        />
        <StatCard
          title="Pending"
          value={counts.pending}
        />
        <StatCard
          title="Diterima"
          value={counts.diterima}
        />
        <StatCard
          title="Ditolak"
          value={counts.ditolak}
        />
      </div>
    </div>
  );
}
function FilterSelect({ label, value, onChange, options, disabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find((o) => o.value === value)?.label || options[0].label;

  return (
    <div className="relative w-full sm:w-56">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 text-sm bg-white border border-gray-200 rounded-xl text-left flex justify-between items-center text-gray-700 shadow-sm hover:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all disabled:opacity-50"
      >
        <span>{selectedLabel}</span>
        <span className="text-gray-400 text-[10px]">▼</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 mt-1.5 py-1">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-100 transition-colors"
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
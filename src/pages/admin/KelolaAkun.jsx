import { useEffect, useState } from "react";
import { adminListUsers, adminActivateUser, adminBanUser, adminDeleteUser } from "../../api/users";

export default function KelolaAkun() {
  const [accounts, setAccounts] = useState([]);
  const [filterProdi, setFilterProdi] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminListUsers({ prodi: filterProdi, status: filterStatus });
      setAccounts(res.users || []);
    } catch (err) {
      console.error(err);
      setAccounts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filterProdi, filterStatus]);

  const handleAktifkan = async (id) => {
    try {
      const { user } = await adminActivateUser(id);
      setAccounts((prev) => prev.map((u) => (u.id === id ? user : u)));
    } catch (err) {
      alert("Gagal mengaktifkan akun.");
    }
  };

  const handleTolak = async (id) => {
    if (!confirm("Apakah Anda yakin ingin menghapus pendaftaran ini?")) return;
    try {
      await adminDeleteUser(id);
      setAccounts((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      alert("Gagal menghapus akun.");
    }
  };

  const handleBanToggle = async (id) => {
    try {
      const target = accounts.find((u) => u.id === id);
      const { user } = await adminBanUser(id, !target.is_banned);
      setAccounts((prev) => prev.map((u) => (u.id === id ? user : u)));
    } catch (err) {
      alert("Gagal memperbarui status ban.");
    }
  };

  return (
    <div className="px-6 py-8 mx-auto max-w-7xl min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="mb-8 p-6 md:p-8 bg-green-700 rounded-3xl text-white shadow-md">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Kelola Akun</h1>
        <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">Validasi akses dan kelola status mahasiswa.</p>
      </div>

      {/* Filter Inline Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <FilterSelect 
            label="Program Studi" 
            value={filterProdi} 
            onChange={setFilterProdi} 
            options={[
              { label: "Semua Program Studi", value: "" }, 
              { label: "Informatika (IF)", value: "IF" }, 
              { label: "Sistem Informasi (SI)", value: "SI" }
            ]} 
          />
        </div>
        <div className="flex-1">
          <FilterSelect
          label="Status Akun"
          value={filterStatus}
          onChange={setFilterStatus}
          options={[
            { label: "Semua Status", value: "" },
            { label: "Aktif", value: "Aktif" },
            { label: "Banned", value: "Banned" },
            { label: "Pending", value: "Pending" }   // ← ubah ini
          ]}
        />
        </div>
      </div>

      {/* Data Display */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Menyelaraskan data pengguna...</div>
      ) : (
        <div className="space-y-4">
          {/* List untuk Mobile */}
          <div className="grid gap-4 lg:hidden">
            {accounts.map((acc) => (
              <div key={acc.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${acc.isActive ? "bg-green-1000" : "bg-amber-400"}`} />
                <div className="pl-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Nama</p>
                      <h3 className="font-bold text-gray-800">{acc.name}</h3>
                    </div>
                    <StatusBadge acc={acc} />
                  </div>
                  <div className="flex gap-8 mb-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">NIM</p>
                      <p className="font-mono text-sm font-medium">{acc.nim}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Prodi</p>
                      <p className="text-sm font-semibold">{acc.prodi}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-50">
                    <ActionGroup acc={acc} onAktif={handleAktifkan} onTolak={handleTolak} onBan={handleBanToggle} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabel untuk Desktop */}
          <div className="hidden lg:block overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4 text-left font-bold">Nama</th>
                  <th className="p-4 text-left font-bold">NIM</th>
                  <th className="p-4 text-left font-bold">Status</th>
                  <th className="p-4 text-center font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {accounts.map((acc) => (
                  <tr key={acc.id} className="hover:bg-gray-50/50 transition">
                    <td className="p-4 font-semibold text-gray-800">{acc.name}</td>
                    <td className="p-4 font-mono text-gray-600">{acc.nim}</td>
                    <td className="p-4"><StatusBadge acc={acc} /></td>
                    <td className="p-4 flex justify-center"><ActionGroup acc={acc} onAktif={handleAktifkan} onTolak={handleTolak} onBan={handleBanToggle} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
function StatusBadge({ acc }) {
  const isPending = !acc.isActive;
  const isBanned = acc.is_banned;
  const color = isPending ? "bg-amber-50 text-amber-700 border-amber-200" : isBanned ? "bg-red-50 text-red-700 border-red-200" : "bg-green-100 text-green-700 border-green-200";
  return <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${color}`}>{isPending ? "Pending" : isBanned ? "Banned" : "Aktif"}</span>;
}

function ActionGroup({ acc, onAktif, onTolak, onBan }) {
  return (
    <div className="flex gap-2">
      {!acc.isActive ? (
        <>
          <button onClick={() => onAktif(acc.id)} className="px-4 py-2 bg-green-600 text-white rounded-lg text-xs font-bold shadow-sm hover:bg-green-700 active:scale-95 transition-all">Validasi</button>
          <button onClick={() => onTolak(acc.id)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold hover:bg-gray-200 active:scale-95 transition-all">Hapus</button>
        </>
      ) : (
        <button onClick={() => onBan(acc.id)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${acc.is_banned ? "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100" : "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"}`}>
          {acc.is_banned ? "Unban" : "Blokir"}
        </button>
      )}
    </div>
  );
}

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
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 mt-1 overflow-hidden py-1">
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
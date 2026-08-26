import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function ProfilAdmin() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <span className="text-4xl mb-3 animate-bounce">🔒</span>
        <p className="text-gray-500 font-medium text-sm">
          Sesi tidak ditemukan. Silakan login terlebih dahulu untuk melihat informasi profil.
        </p>
      </div>
    );
  }

  // Mengambil inisial nama admin untuk avatar placeholder
  const getInitial = (name) => {
    if (!name) return "A";
    return name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
  };

const fields = [
  {
    label: "Nama Lengkap",
    value: currentUser.name || "Administrator",
  },
  {
    label: "Alamat Email",
    value: currentUser.email || "-",
  },
  {
    label: "Hak Akses",
    value: "Administrator",
  },
];

  return (
    <div className="px-6 py-8 mx-auto max-w-6xl min-h-screen bg-gray-50/50 space-y-6">
      
      {/* BANNER HEADER (Tema Hijau Solid Premium) */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Profil Admin
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Informasi kredensial dan hak operasional akun admin repositori Anda.
            </p>
          </div>
        </div>
      </div>

      {/* CARD KONTEN UTAMA */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8 space-y-8">
        
        {/* Identitas Ringkas & Avatar Section */}
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-gray-100">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 text-white font-black text-2xl flex items-center justify-center shadow-md border border-green-800">
            {getInitial(currentUser.name)}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-900">{currentUser.name || "Administrator"}</h2>
            <p className="text-sm text-gray-500 font-medium mt-0.5">{currentUser.email || "—"}</p>
          </div>
        </div>

        {/* Data Fields Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {fields.map((f) => (
            <Field key={f.label} label={f.label} value={f.value} icon={f.icon} />
          ))}
        </div>

        <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-4 text-amber-900 text-xs sm:text-sm flex items-start gap-3 shadow-sm">
          <p className="font-medium leading-relaxed">
            <strong>Informasi:</strong> Perubahan nama dan kata sandi dapat dilakukan melalui menu
            <b> Pengaturan Profil</b>. Apabila terdapat kendala akses sistem atau perubahan hak
            administrator, silakan hubungi pengelola sistem.
          </p>
        </div>
        {/* Tombol Navigasi Aksi */}
        <div className="pt-2 flex justify-end">
          <Link
            to="/admin/pengaturan"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 rounded-xl shadow-sm transition-all inline-flex items-center gap-2"
          >
          Pengaturan Profil
          </Link>
        </div>
      </div>
    </div>
  );
}

/* SUB-KOMPONEN FIELD PRESTISIUS */
function Field({ label, value, icon }) {
  return (
    <div className="flex items-start gap-3.5 p-3.5 rounded-xl border border-gray-50 bg-gray-50/40 hover:bg-gray-50 hover:border-gray-100 transition-all">
      <div className="">
        {icon}
      </div>
      <div className="space-y-0.5 min-w-0">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="font-semibold text-gray-800 truncate text-sm sm:text-base">{value}</p>
      </div>
    </div>
  );
}
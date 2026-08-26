import { useAuth } from "../../context/AuthContext";

export default function Profil() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[55vh] text-center px-4 animate-fade-in">
        <span className="text-5xl mb-4 animate-bounce"></span>
        <h3 className="text-base font-bold text-gray-700">Akses Terbatasi</h3>
        <p className="text-gray-400 font-medium text-xs max-w-xs mx-auto mt-1 leading-relaxed">
          Silakan masuk ke akun Anda terlebih dahulu untuk melihat detail informasi profil akademik.
        </p>
      </div>
    );
  }

  // Mengambil inisial nama (maksimal 2 huruf) untuk dijadikan avatar premium
  const getInitials = (name) => {
    if (!name) return "M";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="px-1 py-4 mx-auto max-w-6xl space-y-8 animate-fade-in">
      
      {/* 1. HEADER BANNER DENGAN BACKGROUND GRADASI HIJAU (KONSISTEN) */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
        <div className="flex items-center gap-5 relative z-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Profil Mahasiswa</h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium leading-relaxed">
              Informasi lengkap akun akademik dan otentikasi data Anda.
            </p>
          </div>
        </div>
      </div>

      {/* CARD KONTEN UTAMA PROFIL */}
      <div className="bg-white border border-gray-100 shadow-xs rounded-3xl p-6 md:p-8 space-y-8">
        
        {/* AVATAR & RINGKASAN NAMA UTAMA */}
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-gray-50 text-center sm:text-left">
          <div className="w-20 h-20 bg-gradient-to-tr from-green-600 to-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-md shadow-green-600/10 shrink-0 select-none">
            {getInitials(currentUser.name)}
          </div>
          <div className="space-y-1 min-w-0">
            <h2 className="text-xl font-black text-gray-800 tracking-tight truncate max-w-md">
              {currentUser.name}
            </h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2.5 py-1 border border-gray-100 rounded-lg inline-block">
              Mahasiswa Aktif
            </p>
          </div>
        </div>

        {/* DATA GRID INFORMASI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          <ProfileField label="Nama Lengkap" value={currentUser.name} />
          <ProfileField label="Nomor Induk Mahasiswa (NIM)" value={currentUser.nim || "-"} />
          <ProfileField label="Program Studi" value={currentUser.prodi || "-"}/>
          <ProfileField label="Alamat Email" value={currentUser.email} />
        </div>

        {/* INFO BOX PERINGATAN BERSALURAN WARNA EMERALD/GREEN */}
        <div className="p-4 bg-amber-50/50 border border-amber-200/60 rounded-2xl text-amber-900 flex items-start gap-3 shadow-xs">
          
          <div className="text-xs md:text-sm font-medium leading-relaxed text-amber-800">
            <p className="font-bold text-amber-900 mb-0.5">Ketentuan Data Akademik:</p>
            Seluruh komponen data penting (NIM, Prodi, dan Email) dikunci otomatis oleh sistem dan tidak dapat diubah secara mandiri. Apabila terdapat kekeliruan, mohon segera hubungi loket <b>Admin Prodi</b> untuk sinkronisasi ulang.
          </div>
        </div>

      </div>

    </div>
  );
}

/* ===================== SUB KOMPONEN FIELD PROFIL PREMIUM ===================== */
function ProfileField({ label, value, icon }) {
  return (
    <div className="flex items-start gap-3.5 p-4 bg-gray-50/30 border border-gray-100 rounded-2xl hover:bg-gray-50 hover:border-gray-200/80 transition-all duration-200 group">
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p className="font-bold text-gray-800 text-sm md:text-base break-words">
          {value}
        </p>
      </div>
    </div>
  );
}
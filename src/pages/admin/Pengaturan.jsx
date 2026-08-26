import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  apiUpdateProfile,
  apiChangePassword,
} from "../../api/auth";

export default function Pengaturan() {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser?.name || "");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setSuccessMessage("");

  try {
    // ================= UPDATE NAMA =================
    const profile = await apiUpdateProfile(name);

    updateProfile(profile.user);

    // ================= UPDATE PASSWORD =================
    if (currentPassword || newPassword || confirmPassword) {

      if (newPassword !== confirmPassword) {
        throw new Error("Konfirmasi password tidak sama.");
      }

      await apiChangePassword({
        currentPassword,
        newPassword,
      });

      // Reset field password
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }

    setSuccessMessage("Perubahan profil admin berhasil disimpan!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

  } catch (err) {
    alert(
      err?.response?.data?.message ||
      err.message ||
      "Terjadi kesalahan."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="px-6 py-8 mx-auto max-w-6xl min-h-screen bg-gray-50/50 space-y-6">
      
      {/* BANNER HEADER (Tema Hijau Solid Premium) */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Pengaturan Akun
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium">
              Perbarui identitas publik profil dan amankan kredensial kata sandi admin Anda.
            </p>
          </div>
        </div>
      </div>

      {/* CARD KONTEN UTAMA */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 md:p-8 space-y-6">
        
        {/* Notifikasi Sukses / Inline Toast */}
        {successMessage && (
          <div className="p-4 text-sm font-semibold text-green-800 border border-green-200/80 bg-green-100/80 rounded-xl flex items-center gap-2.5 shadow-sm backdrop-blur animate-fade-in">
            <span className="text-lg">✨</span> {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Input Nama Lengkap */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700">Nama Lengkap Admin</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 mt-1.5 text-sm bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-sm font-medium"
              placeholder="Masukkan nama lengkap baru"
              required
            />
          </div>

          {/* Input Email (Disabled) */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">Alamat Email Sistem</label>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200/40">
              Terkunci
              </span>
            </div>
            <input
              type="email"
              value={currentUser?.email || ""}
              disabled
              className="w-full px-4 py-2.5 mt-1.5 text-sm bg-gray-50 border border-gray-200/60 rounded-xl text-gray-400 cursor-not-allowed shadow-inner font-mono"
            />
            <p className="mt-1 ml-0.5 text-xs text-gray-400">
              Email tidak dapat diubah secara mandiri.
            </p>
          </div>

          {/* ===================== UBAH PASSWORD ===================== */}
          <div className="pt-3 border-t border-gray-100">

            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-800">
                Ubah Kata Sandi
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Gunakan password yang kuat untuk menjaga keamanan akun administrator.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <FieldPassword
                label="Password Saat Ini"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />

              <FieldPassword
                label="Password Baru"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <FieldPassword
                label="Konfirmasi Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

            </div>

          </div>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex gap-3">

            <div className="text-xs leading-relaxed text-amber-800">

              <b>Alamat email administrator</b> dikunci sebagai identitas akun.
              Apabila diperlukan perubahan email administrator,
              silakan hubungi pengelola sistem.

            </div>

          </div>

          {/* Tombol Aksi submit Perubahan */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:opacity-50 rounded-xl shadow-sm transition-all text-center flex items-center justify-center gap-2"
            >
              {loading && (
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 010 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                  />
                </svg>
              )}
              {loading ? "Memproses Pembaruan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
function FieldPassword({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
        {label}
      </label>

      <input
        type="password"
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 text-sm font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-600 focus:outline-none transition-all duration-200"
      />
    </div>
  );
}
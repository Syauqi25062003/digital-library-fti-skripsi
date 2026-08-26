import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { apiChangePassword } from "../../api/auth";

export default function Pengaturan() {
  const { currentUser, updateProfile } = useAuth();

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[55vh] text-center px-4 animate-fade-in">
        <h3 className="text-base font-bold text-gray-700">Akses Terbatasi</h3>
        <p className="text-gray-400 font-medium text-xs max-w-xs mx-auto mt-1 leading-relaxed">
          Silakan masuk ke akun Anda terlebih dahulu untuk mengonfigurasi pengaturan profil.
        </p>
      </div>
    );
  }

  const [name, setName] = useState(currentUser.name);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setSuccess(false);

  try {
    // Update nama
    await updateProfile({ name });

    // Jika user mengisi password
    if (currentPassword || newPassword || confirmPassword) {
      if (newPassword !== confirmPassword) {
        throw new Error("Konfirmasi password tidak sama.");
      }

      await apiChangePassword({
        currentPassword,
        newPassword,
      });

      // Kosongkan field password
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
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
    <div className="px-1 py-4 mx-auto max-w-6xl space-y-8 animate-fade-in">
      
      {/* 1. HEADER BANNER GREEN GRADASI (KONSISTEN) */}
      <div className="p-6 md:p-8 bg-green-700 rounded-3xl shadow-md border border-green-800 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
        <div className="flex items-center gap-5 relative z-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Pengaturan Akun</h1>
            <p className="mt-1.5 text-sm md:text-base text-green-100 font-medium leading-relaxed">
              Kelola informasi dasar dan konfigurasi data akun Anda.
            </p>
          </div>
        </div>
      </div>

      {/* NOTIFIKASI BERHASIL */}
      {success && (
        <div className="p-4 text-sm text-emerald-800 border border-emerald-200 rounded-2xl bg-emerald-50 flex items-center gap-2.5 shadow-xs animate-fade-in">
          <span className="text-lg"></span> Nama akun Anda berhasil diperbarui!
        </div>
      )}

      {/* BLOCK FORM UTAMA */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 shadow-xs rounded-3xl p-6 md:p-8 space-y-6"
      >
        <div className="space-y-5">
          {/* Input yang dapat diedit */}
          <FieldEditable
            label="Nama Lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Kolom Terkunci (Read-Only) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            <FieldReadOnly label="NIM" value={currentUser.nim || "-"} />
            <FieldReadOnly label="Program Studi" value={currentUser.prodi || "-"} />
            <FieldReadOnly label="Alamat Email" value={currentUser.email} />
          </div>
        </div>

        
        {/* ===================== UBAH PASSWORD ===================== */}
        <div className="pt-6 border-t border-gray-100">

          <div className="mb-5">
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-800">
            Ubah Kata Sandi
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Gunakan password yang kuat untuk menjaga keamanan akun Anda.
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

        {/* ===================== INFO ===================== */}
        <div className="p-4 bg-green-100 border border-amber-200 rounded-2xl flex items-start gap-3">

          <div>

            <h4 className="font-semibold text-amber-800 mb-1">
              Informasi
            </h4>

            <p className="text-sm text-amber-700 leading-relaxed">
              Data akademik seperti <b>NIM</b>, <b>Program Studi</b>, dan
              <b> Alamat Email</b> tidak dapat diubah secara mandiri.
              Apabila terdapat kekeliruan data, silakan menghubungi Admin Program Studi.
            </p>

          </div>

        </div>

        {/* TOMBOL SIMPAN AKSI */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading || name.trim() === ""}
            className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:opacity-50 rounded-xl shadow-sm transition-all text-center flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Menyimpan...
              </>
            ) : (
              "Simpan Perubahan"
            )}
          </button>
        </div>
      </form>

    </div>
  );
}

/* ===================== SUB KOMPONEN INPUT EDITABLE ===================== */
function FieldEditable({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 text-sm font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-600 focus:outline-none transition-all duration-200 shadow-inner"
        required
      />
    </div>
  );
}

/* ===================== SUB KOMPONEN PASSWORD ===================== */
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
        className="w-full px-4 py-3 text-sm font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-600 focus:outline-none transition-all duration-200 shadow-inner"
      />
    </div>
  );
}

/* ===================== SUB KOMPONEN INPUT READ-ONLY ===================== */
function FieldReadOnly({ label, value }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-wider">
        <span>{label}</span>
        <span className="text-[10px]" title="Data dikunci sistem"></span>
      </label>
      <input
        type="text"
        value={value}
        disabled
        className="w-full px-4 py-3 text-sm font-bold text-gray-400 bg-gray-50 border border-gray-100 rounded-xl cursor-not-allowed select-none"
      />
    </div>
  );
}
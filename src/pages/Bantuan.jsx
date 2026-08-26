// src/pages/Bantuan.jsx
import React, { useState } from "react";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";

const faqData = [
  {
    question: "Bagaimana cara mendaftar akun baru?",
    answer:
      "Klik tombol 'Daftar' di pojok kanan atas bilah navigasi (navbar) dan gunakan alamat email institusi resmi kampus Anda (@student.unsap.ac.id) untuk proses registrasi mahasiswa."
  },
  {
    question: "Bagaimana jika saya tidak bisa masuk (login)?",
    answer:
      "Klik tombol 'Masuk' di navbar, masukkan email kampus serta kata sandi Anda dengan benar. Jika melupakan kata sandi, silakan hubungi pusat administrasi bagian tata usaha FTI untuk pengaturan ulang berkala."
  },
  {
    question: "Bagaimana prosedur mengunggah laporan KP atau Skripsi?",
    answer:
      "Setelah berhasil masuk ke akun Anda, akses dashboard utama mahasiswa. Pilih menu 'Unggah Laporan', lengkapi isian form metadata (judul, abstrak, prodi), kemudian unggah dokumen dalam format berkas PDF resmi."
  },
  {
    question: "Bagaimana cara melacak dan menemukan dokumen tertentu?",
    answer:
      "Anda dapat memanfaatkan fitur bilah pencarian atau menerapkan filter multi-variabel (berdasarkan rumpun Program Studi atau tahun kelulusan) langsung melalui halaman Beranda utama."
  },
  {
    question: "Apakah saya bisa membaca dan mengunduh berkas PDF penuh?",
    answer:
      "Ya, mahasiswa yang telah memiliki akun terverifikasi aktif dan berstatus masuk (login) memiliki otoritas penuh untuk meninjau (preview) naskah lengkap serta mengunduh dokumen PDF tersebut."
  },
  {
    question: "Apakah dokumen repositori ini dapat diakses secara publik?",
    answer:
      "Masyarakat umum hanya dapat melihat daftar tajuk koleksi dan abstrak dokumen yang telah berstatus disetujui ('Diterima') oleh admin perpustakaan. Pratinjau lembar lampiran penuh tetap mewajibkan otentikasi login."
  }
];

export default function Bantuan() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-10 animate-fade-in">
      
      {/* ================= 1. HEADER HALAMAN ================= */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[10px] font-black uppercase tracking-wider text-emerald-700">
          <FiHelpCircle className="text-xs" /> Pusat Bantuan Pengguna
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">
          Pertanyaan yang Sering Diajukan
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 font-medium max-w-lg mx-auto leading-relaxed">
          Halaman ini berisi panduan cepat penggunaan sistem dan jawaban atas kendala teknis operasional sistem repositori digital library FTI.
        </p>
      </div>

      {/* ================= 2. DAFTAR FAQ AKORDION MODERN ================= */}
      <div className="space-y-4 max-w-3xl mx-auto">
        {faqData.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`bg-white border rounded-2xl transition-all duration-300 shadow-xs ${
                isOpen 
                  ? "border-emerald-600 ring-4 ring-emerald-500/5" 
                  : "border-gray-100 hover:border-gray-200 hover:shadow-md"
              }`}
            >
              {/* Tombol Pemicu Akordion */}
              <button
                onClick={() => toggle(idx)}
                className="w-full flex justify-between items-center px-6 py-4 text-left font-bold text-xs sm:text-sm text-gray-700 hover:text-emerald-700 rounded-2xl transition-colors focus:outline-none select-none"
              >
                <span className={isOpen ? "text-emerald-700" : ""}>{faq.question}</span>
                <FiChevronDown
                  className={`text-base text-gray-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-emerald-600" : ""
                  }`}
                />
              </button>

              {/* Kontainer Isi Jawaban dengan Transisi Tinggi Halus (CSS Grid Smooth Height) */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-gray-400 font-medium leading-relaxed border-t border-gray-50 mt-1">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
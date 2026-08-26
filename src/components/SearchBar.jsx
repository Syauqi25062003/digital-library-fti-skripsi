import React from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative group max-w-6xl mx-auto mb-8 px-4">
      {/* Ikon Pencarian */}
      <div className="absolute inset-y-0 left-7 flex items-center pointer-events-none text-emerald-600">
        <FiSearch className="text-lg" />
      </div>

      {/* Input Field */}
      <input
        type="text"
        placeholder="Cari judul, penulis, atau kata kunci..."
        className="
          w-full pl-12 pr-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-xs
          placeholder:text-gray-400 text-sm font-medium text-gray-700
          focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 
          transition-all duration-300
        "
        value={value}
        onChange={onChange}
      />
      
      {/* Efek Garis Bawah yang muncul saat fokus (Opsional) */}
      <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-500 scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-center rounded-full"></div>
    </div>
  );
}